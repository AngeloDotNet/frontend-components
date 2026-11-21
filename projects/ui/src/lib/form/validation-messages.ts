import { InjectionToken } from '@angular/core';
import { ValidationErrors } from '@angular/forms';

/** Dato un errore Angular, restituisce il testo da mostrare all'utente. */
export type ValidationMessageFn = (error: unknown) => string;

/** Mappa chiave-errore Angular → funzione che produce il messaggio. */
export type ValidationMessages = Record<string, ValidationMessageFn>;

/** Messaggi di default in italiano. L'app può sostituirli con un provider diretto. */
export const DEFAULT_VALIDATION_MESSAGES: ValidationMessages = {
  required: () => 'Campo obbligatorio',
  email: () => 'Indirizzo email non valido',
  minlength: (e) => `Inserire almeno ${(e as { requiredLength: number }).requiredLength} caratteri`,
  maxlength: (e) => `Inserire al massimo ${(e as { requiredLength: number }).requiredLength} caratteri`,
  min: (e) => `Il valore deve essere almeno ${(e as { min: number }).min}`,
  max: (e) => `Il valore deve essere al massimo ${(e as { max: number }).max}`,
  pattern: () => 'Formato non valido'
};

/** Token per personalizzare o estendere i messaggi di validazione dell'app. */
export const UI_VALIDATION_MESSAGES = new InjectionToken<ValidationMessages>('UI_VALIDATION_MESSAGES', {
  providedIn: 'root',
  factory: () => DEFAULT_VALIDATION_MESSAGES
});

/**
 * Traduce il primo errore presente in un testo. Restituisce `null` se non ci sono errori
 * o se nessuna chiave è mappata.
 */
export function firstErrorMessage(errors: ValidationErrors | null, messages: ValidationMessages): string | null {
  if (!errors) {
    return null;
  }
  for (const key of Object.keys(errors)) {
    const fn = messages[key];
    if (fn) {
      return fn(errors[key]);
    }
  }
  return null;
}
