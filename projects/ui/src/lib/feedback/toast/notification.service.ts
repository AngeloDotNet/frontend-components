import { inject, Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

export type UiNotificationSeverity = 'success' | 'info' | 'warn' | 'error';

/**
 * Notifiche transitorie (toast). Richiede che `<ui-toaster />` sia presente una volta nell'app.
 * Espone un'API semplice; `MessageService` di PrimeNG resta un dettaglio interno.
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly messages = inject(MessageService);

  success(summary: string, detail?: string): void {
    this.show('success', summary, detail);
  }

  info(summary: string, detail?: string): void {
    this.show('info', summary, detail);
  }

  warn(summary: string, detail?: string): void {
    this.show('warn', summary, detail);
  }

  error(summary: string, detail?: string): void {
    this.show('error', summary, detail);
  }

  /** Rimuove tutte le notifiche visibili. */
  clear(): void {
    this.messages.clear();
  }

  private show(severity: UiNotificationSeverity, summary: string, detail?: string): void {
    this.messages.add({ severity, summary, detail });
  }
}
