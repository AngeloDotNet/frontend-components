import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideUi } from '../../core/provide-ui';
import { UiSkeleton } from './ui-skeleton';

describe('UiSkeleton', () => {
  let fixture: ComponentFixture<UiSkeleton>;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [UiSkeleton], providers: [provideUi()] });
    fixture = TestBed.createComponent(UiSkeleton);
  });

  it('renderizza uno skeleton con forma rettangolare di default', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.p-skeleton')).not.toBeNull();
  });

  it('applica la forma circolare quando richiesta', () => {
    fixture.componentRef.setInput('shape', 'circle');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.p-skeleton')?.classList).toContain('p-skeleton-circle');
  });

  it('applica larghezza e altezza agli stili', () => {
    fixture.componentRef.setInput('width', '120px');
    fixture.componentRef.setInput('height', '40px');
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.p-skeleton') as HTMLElement;
    expect(el.style.width).toBe('120px');
    expect(el.style.height).toBe('40px');
  });
});
