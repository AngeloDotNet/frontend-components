import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { settle } from '../../form/testing/settle';
import { UiDataView, UiDataViewLazyEvent } from './ui-data-view';
import { UiItemDirective } from './ui-item.directive';

interface Member {
  name: string;
  role: string;
}

const MEMBERS: Member[] = [
  { name: 'Carla', role: 'Designer' },
  { name: 'Anna', role: 'Dev' },
  { name: 'Marco', role: 'PM' }
];

@Component({
  imports: [UiDataView, UiItemDirective],
  template: `
    <ui-data-view
      [value]="members()"
      [layout]="layout()"
      [paginator]="true"
      [rows]="2"
      [lazy]="lazy()"
      [totalRecords]="total()"
      (lazyLoad)="events.push($event)"
    >
      <ng-template uiItem let-item>
        <strong class="custom">{{ item.name }} – {{ item.role }}</strong>
      </ng-template>
    </ui-data-view>
  `
})
class CustomHostComponent {
  readonly members = signal<Member[]>(MEMBERS);
  readonly layout = signal<'list' | 'grid'>('list');
  readonly lazy = signal(false);
  readonly total = signal<number | undefined>(undefined);
  readonly events: UiDataViewLazyEvent[] = [];
}

@Component({
  imports: [UiDataView],
  template: `<ui-data-view [value]="members" labelField="name" [rows]="10" />`
})
class DefaultHostComponent {
  readonly members = MEMBERS;
}

describe('UiDataView', () => {
  describe('con template uiItem', () => {
    let fixture: ComponentFixture<CustomHostComponent>;
    let host: CustomHostComponent;

    const items = (): HTMLElement[] => Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('strong.custom'));

    beforeEach(async () => {
      TestBed.configureTestingModule({ imports: [CustomHostComponent], providers: [provideUi()] });
      fixture = TestBed.createComponent(CustomHostComponent);
      host = fixture.componentInstance;
      await settle(fixture);
    });

    it('usa il template personalizzato per ogni elemento', () => {
      expect(items()[0].textContent?.trim()).toBe('Carla – Designer');
    });

    it('pagina gli elementi secondo rows', () => {
      expect(items().length).toBe(2);
    });

    it('in layout list usa la classe list', () => {
      expect((fixture.nativeElement as HTMLElement).querySelector('.p-dataview-list')).not.toBeNull();
    });

    it('in layout grid usa la classe grid', async () => {
      host.layout.set('grid');
      await settle(fixture);
      expect((fixture.nativeElement as HTMLElement).querySelector('.p-dataview-grid')).not.toBeNull();
    });

    it('in modalità lazy emette lazyLoad al cambio pagina', async () => {
      host.lazy.set(true);
      host.total.set(3);
      await settle(fixture);
      const pages = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('.p-paginator-page');
      pages[1].click();
      await settle(fixture);
      expect(host.events[host.events.length - 1].first).toBe(2);
    });
  });

  describe('senza template uiItem', () => {
    let fixture: ComponentFixture<DefaultHostComponent>;

    beforeEach(async () => {
      TestBed.configureTestingModule({ imports: [DefaultHostComponent], providers: [provideUi()] });
      fixture = TestBed.createComponent(DefaultHostComponent);
      await settle(fixture);
    });

    it('mostra il campo labelField come fallback', () => {
      const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
      expect(text).toContain('Carla');
      expect(text).toContain('Anna');
    });
  });
});
