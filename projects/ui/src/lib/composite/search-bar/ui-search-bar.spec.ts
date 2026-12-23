import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { UiSearchBar } from './ui-search-bar';

@Component({
  imports: [UiSearchBar],
  template: `<ui-search-bar placeholder="Cerca clienti" (queryChange)="queries.push($event)" />`
})
class HostComponent {
  readonly queries: string[] = [];
}

describe('UiSearchBar', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({ imports: [HostComponent], providers: [provideUi()] });
    fixture = TestBed.createComponent(HostComponent);
    await settle(fixture);
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
  });

  const input = (): HTMLInputElement => fixture.nativeElement.querySelector('input');

  const type = (text: string): void => {
    input().value = text;
    input().dispatchEvent(new Event('input'));
  };

  it('mostra il placeholder', () => {
    expect(input().placeholder).toBe('Cerca clienti');
  });

  it('è un campo di tipo search con la lente decorativa', () => {
    expect(input().type).toBe('search');
    const icon = fixture.nativeElement.querySelector('p-inputicon');
    expect(icon?.querySelector('svg')).not.toBeNull();
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
  });

  it('emette una ricerca vuota quando il campo viene svuotato dal pulsante nativo', () => {
    type('rossi');
    vi.advanceTimersByTime(300);
    type('');
    vi.advanceTimersByTime(300);
    expect(fixture.componentInstance.queries).toEqual(['rossi', '']);
  });

  it('emette queryChange solo dopo 300 ms dall ultima digitazione', async () => {
    type('ro');
    vi.advanceTimersByTime(200);
    type('ross');
    vi.advanceTimersByTime(200);
    expect(fixture.componentInstance.queries).toEqual([]);
    vi.advanceTimersByTime(150);
    expect(fixture.componentInstance.queries).toEqual(['ross']);
  });

  it('non riemette lo stesso testo due volte di seguito', () => {
    type('ab');
    vi.advanceTimersByTime(300);
    type('ab');
    vi.advanceTimersByTime(300);
    expect(fixture.componentInstance.queries).toEqual(['ab']);
  });
});
