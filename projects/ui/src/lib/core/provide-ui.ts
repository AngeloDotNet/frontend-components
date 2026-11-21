import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { providePrimeNG } from 'primeng/config';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import Aura from '@primeuix/themes/aura';

/**
 * Configurazione unica della libreria. L'app consumatrice la chiama una sola volta
 * in `app.config.ts`; non importa PrimeNG direttamente.
 * Fornisce anche i servizi di notifica e conferma usati da `NotificationService` e `ConfirmService`.
 */
export function provideUi(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: { darkModeSelector: '.app-dark' }
      },
      ripple: true
    }),
    MessageService,
    ConfirmationService,
    DialogService
  ]);
}
