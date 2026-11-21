import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { UiInputText } from '../../form/input-text/ui-input-text';

/** Ritardo prima di emettere `queryChange`, come il filtro della tabella. */
export const UI_SEARCH_DEBOUNCE_MS = 300;

/**
 * Campo di ricerca. Emette `queryChange` con il testo dopo una pausa di digitazione (300 ms).
 * Non filtra nulla da solo: il filtro è dell'app.
 */
@Component({
  selector: 'ui-search-bar',
  imports: [ReactiveFormsModule, UiInputText],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-search-bar.html'
})
export class UiSearchBar {
  readonly placeholder = input('Cerca...');
  readonly label = input<string>();

  /** Testo cercato, dopo la pausa di digitazione. */
  readonly queryChange = output<string>();

  protected readonly control = new FormControl('', { nonNullable: true });

  constructor() {
    this.control.valueChanges
      .pipe(
        debounceTime(UI_SEARCH_DEBOUNCE_MS),
        distinctUntilChanged(),
        takeUntilDestroyed()
      )
      .subscribe((query) => this.queryChange.emit(query));
  }

  /** Svuota il campo ed emette subito una ricerca vuota. */
  clear(): void {
    this.control.setValue('');
    this.queryChange.emit('');
  }
}
