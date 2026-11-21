import { ComponentFixture } from '@angular/core/testing';

/**
 * Attende che i componenti basati su `ngModel` (che scrivono in modo asincrono)
 * abbiano propagato il valore al DOM. Usare solo nei test.
 */
export async function settle<T>(fixture: ComponentFixture<T>): Promise<void> {
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
}
