# @angelodotnet/ui

Libreria Angular di componenti astratti e riutilizzabili, costruiti su PrimeNG. L'app consumatrice non importa PrimeNG direttamente: usa solo i componenti `ui-*` e i servizi della libreria.

- Angular 21, standalone, signals, `OnPush`, senza NgModule
- PrimeNG 21 (licenza MIT)
- Selettori con prefisso `ui-`
- Documentazione e stati visivi in Storybook

## Installazione

Il pacchetto è pubblicato su GitHub Packages. Nel progetto consumatore, crea un `.npmrc` che indirizza lo scope a GitHub Packages:

```ini
@angelodotnet:registry=https://npm.pkg.github.com
```

Poi installa la libreria e le sue peer dependency:

```bash
npm install @angelodotnet/ui@0.3.0 primeng @primeuix/themes @angular/cdk
```

Serve un token con permesso `read:packages` per l'installazione. La versione corrente è `0.3.0`: le versioni rilasciate sono elencate nelle release del repository.

## Uso

Configura la libreria una sola volta in `app.config.ts`:

```ts
import { provideUi } from '@angelodotnet/ui';

export const appConfig: ApplicationConfig = {
  providers: [provideUi()]
};
```

`provideUi()` configura il tema PrimeNG (Aura), le animazioni e i servizi di notifica, conferma e dialog.

Esempio con un campo di testo e un pulsante:

```ts
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UiButton, UiInputText } from '@angelodotnet/ui';

@Component({
  imports: [ReactiveFormsModule, UiInputText, UiButton],
  template: `
    <ui-input-text label="Email" [formControl]="email" type="email" />
    <ui-button label="Salva" (pressed)="save()" />
  `
})
export class ExampleComponent {
  readonly email = new FormControl('', { nonNullable: true });

  save(): void {
    console.log(this.email.value);
  }
}
```

## Componenti

| Area | Componenti |
| --- | --- |
| Azioni | `ui-button` |
| Form | `ui-form-field`, `ui-input-text`, `ui-textarea`, `ui-input-number`, `ui-password`, `ui-checkbox`, `ui-toggle-switch`, `ui-radio-group`, `ui-select`, `ui-multi-select`, `ui-datepicker`, `ui-autocomplete`, `ui-file-upload` |
| Feedback | `ui-message`, `ui-skeleton`, `ui-progress-bar`, `ui-toaster` (con `NotificationService`), `ui-confirm-dialog` (con `ConfirmService`) |
| Dati | `ui-table`, `ui-data-view`, `ui-tree`, `ui-paginator` |
| Overlay | `ui-dialog`, `DialogService`, `ui-drawer` |
| Navigazione | `ui-menu`, `ui-breadcrumb`, `ui-tabs`, `ui-stepper` |
| Layout | `ui-card`, `ui-page-header`, `ui-app-shell` |
| Composti | `ui-form-builder` (da schema tipizzato), `ui-search-bar`, `ui-empty-state`, `ConfirmReasonService` |

`ui-search-bar` è un campo di tipo `search` con la lente; l'icona è inclusa in PrimeNG e non richiede `primeicons`.

Ogni componente ha la sua documentazione e le sue story in Storybook, pubblicato su [GitHub Pages](https://angelodotnet.github.io/frontend-components/).

### Larghezza della barra laterale

`ui-app-shell` ha una barra laterale larga `16rem`. Per cambiarla, imposta la variabile CSS nel tuo foglio di stile, anche dentro una media query:

```css
ui-app-shell {
  --ui-app-shell-sidebar-width: 20rem;
}
```

## Sviluppo

Requisiti: Node 24 e npm.

```bash
npm ci --ignore-scripts
npm run storybook        # documentazione su http://localhost:6006
npx ng test ui --watch=false
npx ng lint ui
npx ng build ui          # output in dist/ui
npm run build-storybook  # output in storybook-static
```

Il workspace contiene solo la libreria (`projects/ui`) e la sua configurazione Storybook. Non c'è un'app di esempio. Le story usano il font sans-serif di sistema; la libreria non imposta un font ed eredita quello dell'app consumatrice.

## Aggiornamento delle dipendenze

Dependabot (`.github/dependabot.yml`) apre ogni settimana le pull request verso `develop`, con 7 giorni di attesa sulle versioni nuove. Restano bloccati `primeng` 22, `primeicons` 8, `@primeuix/themes` 3 e le versioni maggiori di Angular e dei pacchetti allineati. Il blocco non vale per le pull request di sicurezza, che Dependabot apre verso `main`: vanno controllate prima del merge.

## Versioni e pubblicazione

Ogni modifica alla libreria va registrata con un changeset (`npm run changeset`), committato insieme alla pull request. Il workflow `release.yml` su `develop` apre la PR "Version Packages", che alza la versione e scrive il changelog.

La pubblicazione del pacchetto avviene solo dal workflow `publish.yml`, quando si pusha un tag `X.Y.Z` (senza `v`). Il tag deve corrispondere alla versione in `projects/ui/package.json`.

Lo Storybook online viene ripubblicato dal workflow `pages.yml` a ogni push su `main`. In **Settings → Pages** la sorgente deve essere **GitHub Actions**.

## Licenza

MIT. Vedi `projects/ui/package.json`.
