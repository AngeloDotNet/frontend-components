import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterAll, beforeAll, vi } from 'vitest';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiTab, UiTabContentDirective, UiTabs } from './ui-tabs';

@Component({
  imports: [UiTabs, UiTabContentDirective],
  template: `
    <ui-tabs [tabs]="tabs" [(value)]="current">
      <ng-template uiTabContent="a"><p class="contenuto-a">Primo</p></ng-template>
      <ng-template uiTabContent="b"><p class="contenuto-b">Secondo</p></ng-template>
    </ui-tabs>
  `
})
class HostComponent {
  readonly current = signal('a');
  readonly tabs: UiTab[] = [
    { value: 'a', label: 'Uno' },
    { value: 'b', label: 'Due' }
  ];
}

describe('UiTabs', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  // L'ambiente di test non ha ResizeObserver, che PrimeNG usa in TabList per lo scroll delle schede.
  beforeAll(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe(): void {
          return;
        }
        unobserve(): void {
          return;
        }
        disconnect(): void {
          return;
        }
      }
    );
  });
  afterAll(() => vi.unstubAllGlobals());

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await settle(fixture);
  });

  it('mostra le schede con le etichette', () => {
    const tabs = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('[role="tab"]'));
    expect(tabs.map((t) => t.textContent?.trim())).toEqual(['Uno', 'Due']);
  });

  it('mostra il contenuto della scheda attiva', () => {
    expect(fixture.nativeElement.querySelector('.contenuto-a')).not.toBeNull();
  });

  it('cambia scheda cliccando e aggiorna value', async () => {
    const tabs = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('[role="tab"]');
    tabs[1].click();
    await settle(fixture);
    expect(host.current()).toBe('b');
  });
});
