# RIPARTENZA: punto di ripresa

Documento di stato per riprendere il lavoro senza rifare l'analisi. Il piano completo è in `PIANO.md`, i problemi aperti e le deroghe in `CHECKLIST.md`. Il piano iniziale di plan mode è in `C:\Users\apiro\.claude\plans\crea-un-piano-di-linked-sundae.md`.

Data di riferimento: 2026-11-20.

## 1. Dove siamo

| Fase | Stato |
|---|---|
| 0 Fondamenta | completata |
| 1 Base form | completata |
| 2 Componenti form | completata |
| 3 Feedback | completata |
| 4 Dati | completata, export CSV rimandato per decisione utente |
| 5 Overlay e layout | **da iniziare** (analisi API PrimeNG 21 non ancora fatta) |
| 6 Pattern compositi | da fare |
| 7 Qualità e pubblicazione | da fare |

**In attesa di risposta utente:** conferma sulla verifica dei componenti dati (Fase 4) in Storybook (`http://localhost:6006`). L'utente ha poi letto `CHECKLIST.md` e le story di `ui-toggle-switch`, `ui-textarea`, `ui-select`: non ha ancora chiesto modifiche.

## 2. Decisioni già prese (non riaprire)

- Repo GitHub: owner `AngeloDotNet` (account personale). Scope npm `@angelodotnet/ui`. Registro `https://npm.pkg.github.com`.
- Struttura: monorepo Angular CLI, libreria in `projects/ui`, Storybook in `projects/ui/.storybook`.
- Stack: Angular 21 + PrimeNG 21.1.10 (licenza MIT). PrimeNG 22 scartato per il banner "Invalid PrimeUI License".
- Standalone, signal `input()`/`output()`/`model()`, OnPush, zoneless. Prefisso selettore `ui-`.
- L'app consumatrice non importa PrimeNG direttamente; i wrapper espongono API semantiche.
- Export CSV della tabella: fase separata, non ora.
- Regola di lavoro: una sola domanda per volta quando c'è un'ambiguità; piano in `PIANO.md` prima del codice; problemi trovati in `CHECKLIST.md`.
- Nessun commit git: il repo non è inizializzato (`git status` fallisce). Se si committa, usare l'attribuzione Co-Authored-By indicata nelle istruzioni di sistema.

## 3. Stato tecnico verificato (Fase 4)

- Test: `npx ng test ui --watch=false` → 98/98 verdi, 24 file.
- Lint: `npx eslint projects/ui/src/lib` → pulito.
- Build libreria: `npx ng build ui` → OK.
- Build Storybook: `npx ng run ui:build-storybook` → OK.
- Storybook: 62/62 story caricate senza errori di console. Interazioni Playwright 10/10.
- Script di verifica persistente: `C:\Users\apiro\AppData\Local\Temp\claude\9b254d1395af00bf\2959c30c-fb83-427e-a855-a23b581d1160\scratchpad\verify-stories.mjs`. Verifiche da limitare a `#storybook-root` (la pagina Docs ha una sua tabella di argomenti).

### Struttura libreria (`projects/ui/src/lib`)
- `core/provide-ui.ts`: `provideUi()` = animazioni async + `providePrimeNG` (tema Aura, `darkModeSelector: '.app-dark'`, ripple) + `MessageService` + `ConfirmationService`. Usato anche in `.storybook/preview.ts`.
- `form/`: `BaseControl<T>` (CVA via `NgControl`, `errorText` da `control.touched`/`events`), `UI_VALIDATION_MESSAGES` (default italiano), `toPrimeSize`, `UiOption<T>`, `testing/settle.ts` (solo test).
- Componenti form: input-text, textarea, input-number, password, checkbox, toggle-switch, radio-group, select, datepicker, multi-select, autocomplete (output `queryChange`), file-upload (non CVA).
- `actions/button/ui-button`: varianti `primary|secondary|danger|ghost`.
- `feedback/`: message, skeleton, progress-bar, `NotificationService` + `ui-toaster`, `ConfirmService` + `ui-confirm-dialog`.
- `data/`: paginator, table (`UiColumn<T>`, `uiCell`, lazy, selezione, filtro globale debounced 300 ms, copia `rowsData`), data-view (`uiItem`, layout list/grid), tree (`UiTreeNode<T>`).
- Barrel: `src/public-api.ts`.

### Configurazioni
- `projects/ui/package.json`: nome `@angelodotnet/ui`, 0.1.0, `publishConfig` GitHub Packages, `sideEffects:false`, nessun campo `exports` (lo genera ng-packagr). Peer: Angular, CDK, primeng ^21.1.0, @primeuix/themes ^2.0.3.
- `projects/ui/ng-package.json`: dest `../../dist/ui`.
- `angular.json`: build libreria `@angular/build:ng-packagr`; test `@angular/build:unit-test` (Vitest 4); lint `@angular-eslint/builder:lint`; Storybook `@storybook/angular-vite`, outputDir `storybook-static`.
- `eslint.config.js` (radice) in CommonJS con `require`, include `storybook flat/recommended`.

### Deroghe e limiti aperti (dettaglio in CHECKLIST.md)
- Template inline in spec e stories demo: deroga dell'avviso frontend.md §2.
- `npm audit`: 1 moderata, solo devDependencies di `@angular/cli`. Non applicato `audit fix --force`.
- Versioni `latest` da fissare in `package.json`: `@chromatic-com/storybook`, `playwright`, `vite`.
- Font di base serif nello Storybook (da impostare nel preview).
- `clear()` del toast verificato solo come chiamata, non visivamente.
- Warning install-scripts su `msgpackr-extract` (transitiva di Angular CLI).

## 4. Prossimo passo: Fase 5 (overlay e layout)

Componenti previsti dal piano: `ui-dialog` + `DialogService` tipizzato, `ui-drawer`, `ui-menu` / context menu, `ui-tabs`, `ui-stepper`, `ui-card`, `ui-page-header`, `ui-breadcrumb`, `ui-app-shell` (sidebar + topbar).

Ordine di lavoro proposto:
1. Analisi API PrimeNG 21.1.10 per ciascun componente (`p-dialog`, `p-drawer`, `p-menu`, `p-contextmenu`, `p-tabs`, `p-stepper`, `p-card`, `p-breadcrumb`). Verificare nel `node_modules` i nomi di input/output e se sono standalone. Annotare le conclusioni in `PIANO.md` prima di scrivere codice.
2. Domande all'utente una alla volta solo per le ambiguità reali. Esempi: il `DialogService` deve wrappare `DialogService` di PrimeNG o usare un service proprio? `ui-app-shell` è in scope o è solo una story di esempio?
3. Implementazione per componente: `.ts`, `.html`, `.spec.ts`, `.stories.ts`, export in `public-api.ts`.
4. Verifica: test, lint, build libreria, build Storybook, Playwright su `#storybook-root`.
5. Aggiornare `PIANO.md` e `CHECKLIST.md`.

Non sono ancora state fatte: l'analisi API di Fase 5, le modifiche ai file, la verifica di `providedIn` dei servizi PrimeNG.

## 5. Dopo la Fase 5

- **Fase 6:** `ui-form-builder` (da schema tipizzato), `ui-search-bar`, `ui-empty-state`, `ui-confirm-dialog` composito.
- **Fase 7:** CI GitHub Actions (lint, test, build lib, build Storybook con deploy su Pages), publish su GitHub Packages da tag `v*` con `packages: write`, README, guida di contribuzione, Changesets o release-please, verifica licenza PrimeNG MIT prima del publish, export CSV della tabella se confermato, fissaggio versioni `latest`.
