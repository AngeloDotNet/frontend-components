import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Message } from 'primeng/message';

/** Gravità semantica del messaggio. */
export type UiMessageSeverity = 'info' | 'success' | 'warn' | 'error';

/** Messaggio inline (avviso, esito, nota). Il testo è il contenuto proiettato. */
@Component({
  selector: 'ui-message',
  imports: [Message],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ui-message.html'
})
export class UiMessage {
  readonly severity = input<UiMessageSeverity>('info');
  readonly closable = input(false);
  readonly icon = input<string>();
}
