import { computed, DestroyRef, Directive, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { firstErrorMessage, UI_VALIDATION_MESSAGES } from './validation-messages';

export type UiControlSize = 'sm' | 'md' | 'lg';

let nextId = 0;

const noop = (): void => undefined;

/**
 * Base astratta per i controlli di form della libreria.
 *
 * - Si aggancia a `NgControl` (self) e registra sé stesso come `valueAccessor`:
 *   non fornisce `NG_VALUE_ACCESSOR`, quindi niente ciclo di injection.
 * - Stato come signal: `value`, `disabled`, `errorText`.
 * - L'errore è visibile solo se il controllo è invalido e toccato.
 *
 * Le sottoclassi devono:
 * - chiamare `emitChange(v)` quando l'utente modifica il valore;
 * - chiamare `markTouched()` al blur;
 * - se definiscono `ngOnInit`, chiamare `super.ngOnInit()`.
 */
@Directive()
export abstract class BaseControl<T> implements ControlValueAccessor, OnInit {
  protected readonly ngControl = inject(NgControl, { self: true, optional: true });
  private readonly messages = inject(UI_VALIDATION_MESSAGES);
  private readonly destroyRef = inject(DestroyRef);

  readonly inputId = input<string>(`ui-control-${nextId++}`);
  readonly label = input<string>();
  readonly hint = input<string>();
  readonly size = input<UiControlSize>('md');

  readonly value = signal<T | null>(null);
  readonly disabled = signal(false);

  /** Incrementato a ogni evento del controllo (valore, stato, touched), per rendere reattivo `errorText`. */
  private readonly controlTick = signal(0);

  /** Testo dell'errore da mostrare, o `null` se non va mostrato. */
  readonly errorText = computed<string | null>(() => {
    this.controlTick();
    const control = this.ngControl?.control;
    if (this.disabled() || !control || !control.touched || !control.invalid) {
      return null;
    }
    return firstErrorMessage(control.errors, this.messages);
  });

  private onChangeFn: (value: T | null) => void = noop;
  private onTouchedFn: () => void = noop;

  constructor() {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  ngOnInit(): void {
    // `events` copre cambi di valore, stato e touched, anche se fatti dal form (es. markAllAsTouched).
    this.ngControl?.control?.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.controlTick.update((n) => n + 1);
    });
  }

  writeValue(value: T | null): void {
    this.value.set(value);
  }

  registerOnChange(fn: (value: T | null) => void): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  /** Da chiamare dalla sottoclasse quando l'utente cambia il valore. */
  protected emitChange(value: T | null): void {
    this.value.set(value);
    this.onChangeFn(value);
  }

  /** Da chiamare dalla sottoclasse al blur. */
  protected markTouched(): void {
    this.onTouchedFn();
  }
}
