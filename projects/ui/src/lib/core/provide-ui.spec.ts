import { TestBed } from '@angular/core/testing';
import { Component, inject } from '@angular/core';
import { PrimeNG } from 'primeng/config';
import { provideUi } from './provide-ui';

@Component({ selector: 'ui-test-host', template: '' })
class TestHostComponent {
  readonly config = inject(PrimeNG);
}

describe('provideUi', () => {
  it('registra la configurazione PrimeNG con ripple attivo', () => {
    TestBed.configureTestingModule({
      imports: [TestHostComponent],
      providers: [provideUi()]
    });

    const fixture = TestBed.createComponent(TestHostComponent);
    expect(fixture.componentInstance.config.ripple()).toBe(true);
  });
});
