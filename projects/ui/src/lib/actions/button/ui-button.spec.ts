import { TestBed } from '@angular/core/testing';
import { ComponentFixture } from '@angular/core/testing';
import { Button } from 'primeng/button';
import { provideUi } from '../../core/provide-ui';
import { UiButton } from './ui-button';

describe('UiButton', () => {
  let fixture: ComponentFixture<UiButton>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [UiButton],
      providers: [provideUi()]
    });
    fixture = TestBed.createComponent(UiButton);
  });

  function primeButton(): Button {
    const debug = fixture.debugElement.children[0];
    return debug.componentInstance as Button;
  }

  it('mappa la variante semantica "danger" su severity danger', () => {
    fixture.componentRef.setInput('variant', 'danger');
    fixture.detectChanges();
    expect(primeButton().severity).toBe('danger');
  });

  it('mappa la variante "ghost" su variant text', () => {
    fixture.componentRef.setInput('variant', 'ghost');
    fixture.detectChanges();
    expect(primeButton().variant).toBe('text');
  });

  it('mappa la dimensione "sm" su size small', () => {
    fixture.componentRef.setInput('size', 'sm');
    fixture.detectChanges();
    expect(primeButton().size).toBe('small');
  });

  it('emette pressed al click quando non è disabilitato', () => {
    const spy = vi.fn();
    fixture.componentInstance.pressed.subscribe(spy);
    fixture.componentRef.setInput('label', 'Salva');
    fixture.detectChanges();

    const btn = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });
});
