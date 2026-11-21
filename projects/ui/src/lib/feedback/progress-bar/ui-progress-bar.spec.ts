import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { UiProgressBar } from './ui-progress-bar';

describe('UiProgressBar', () => {
  let fixture: ComponentFixture<UiProgressBar>;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [UiProgressBar], providers: [provideUi()] });
    fixture = TestBed.createComponent(UiProgressBar);
  });

  it('mostra il valore percentuale quando è determinata', () => {
    fixture.componentRef.setInput('value', 40);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('40%');
  });

  it('nasconde il valore quando showValue è false', () => {
    fixture.componentRef.setInput('value', 40);
    fixture.componentRef.setInput('showValue', false);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('40%');
  });

  it('in modalità indeterminata non mostra una percentuale', () => {
    fixture.componentRef.setInput('mode', 'indeterminate');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.p-progressbar')?.classList).toContain('p-progressbar-indeterminate');
  });
});
