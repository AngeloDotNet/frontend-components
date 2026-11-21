# PIANO – Libreria di componenti astratti su PrimeNG

Fonte completa: `C:\Users\apiro\.claude\plans\crea-un-piano-di-linked-sundae.md`

## Obiettivo
Libreria Angular di componenti astratti riutilizzabili sopra PrimeNG, con Storybook per documentazione e test visivi, pubblicabile come pacchetto npm su GitHub Packages.

## Versioni (verificate su npm)
- PrimeNG 22.1.5 (latest, MIT). Peer Angular/CDK/forms/router `^22.1.0`.
- `@primeuix/themes` 3.1.1.
- `@angular/cdk` 22.3.0.
- Storybook 10.6.8 (`@storybook/angular-vite`).
- Vitest 5.1.1 (test runner via `@angular/build:unit-test`).
- Node 24.22.3.

## Decisioni
- Monorepo Angular CLI: libreria `projects/ui` (ng-packagr) + Storybook.
- Pacchetto `@angelodotnet/ui` (owner GitHub `AngeloDotNet`, account personale), pubblicazione su `https://npm.pkg.github.com`.
- Standalone, signals, `OnPush`, niente NgModule. Template in file `.html` separati.
- Prefisso selettore `ui-`.
- L'app consumatrice non importa PrimeNG direttamente: passa dai wrapper.
- Pubblicazione solo da CI su tag `X.Y.Z` (senza `v`).

## Stato

Fase 0 (fondamenta): completata, con le eccezioni in `CHECKLIST.md`.
- Workspace Angular 22 senza app. Verifica: `npm audit` 0 vulnerabilità.
- Libreria `projects/ui`. Verifica: `ng build ui` senza errori, output in `dist/ui`.
- `provideUi()` in `projects/ui/src/lib/core/provide-ui.ts`. Verifica: test 1/1 verde.
- Test runner Vitest. Verifica: `ng test ui --watch=false`, 5/5 verdi (2 file di test).
- ESLint (`angular-eslint` + `eslint-plugin-storybook`). Verifica: lint della libreria pulito; restano errori solo nelle stories di esempio da rimuovere (vedi CHECKLIST).
- Storybook 10 con addon a11y, docs, vitest. Verifica: `ng run ui:build-storybook` completato.

Fase 1 (base astratta form): completata, con le eccezioni in CHECKLIST.

Implementato:
- `BaseControl<T>` (`projects/ui/src/lib/form/base-control.ts`): classe astratta con `@Directive()`, necessario per usare `input()` nella base. Implementa `ControlValueAccessor` senza `NG_VALUE_ACCESSOR`: si aggancia a `NgControl` con `inject(NgControl, { self: true, optional: true })` e imposta `valueAccessor = this`, evitando il ciclo di injection.
- Stato con signal: `value`, `disabled` (da `setDisabledState`), `errorText` (computed). Input: `inputId`, `label`, `hint`, `size`.
- Errori: `errorText` è visibile solo se il controllo è invalido e toccato. Il contatore `statusTick` si aggiorna da `statusChanges`, perché gli errori di `NgControl` non sono signal.
- Messaggi: token `UI_VALIDATION_MESSAGES` (`projects/ui/src/lib/form/validation-messages.ts`) con default in italiano. L'app li sostituisce con un provider diretto (`{ provide: UI_VALIDATION_MESSAGES, useValue: {...} }`).
- `UiFormField` (`projects/ui/src/lib/form/form-field/`): presentazionale, con etichetta collegata al controllo, hint, errore e `ng-content`. Non conosce `NgControl`.
- Verifica: 14/14 test verdi (3 file), lint della libreria pulito, `ng build ui` e build Storybook completati.

Note: il controllo concreto di prova (`TestTextInput`) è definito nello spec, non esportato. Nessun componente di produzione in questa fase.

Primo wrapper (Fase 3, anticipato come primo componente di prova della architettura):
- `ui-button` in `projects/ui/src/lib/actions/button/`: `ui-button.ts`, `ui-button.html`, `ui-button.spec.ts`, `ui-button.stories.ts`. Mappa varianti semantiche (`primary`, `secondary`, `danger`, `ghost`) e dimensioni (`sm`, `md`, `lg`) sugli enum di PrimeNG. Verifica: 4 test del componente verdi, build lib e Storybook completate.

## Fase 2 – componenti form (in corso)

Analisi (prima del codice), API verificate in `node_modules/primeng/types`:
- Due strategie, scelte per tipo di controllo PrimeNG:
  - `pInputText` e `pTextarea` su elemento nativo: il wrapper gestisce valore ed eventi (`(input)`, `(blur)`), senza ngModel.
  - `p-inputnumber`, `p-password`, `p-select`, `p-checkbox`, `p-toggleswitch`, `p-radiobutton`: sono già CVA. Il wrapper li collega con `[ngModel]` + `(ngModelChange)` su `value()`/`emitChange()`, più `[disabled]`.
- Ogni componente: `UiXxx extends BaseControl<T>`, selector `ui-xxx`, OnPush, template in file `.html`, `imports` solo di ciò che serve, `size` mappato su `small`/`large` (`sm`/`lg`) di PrimeNG.
- Ogni componente: spec (integrazione con FormControl) + story.
- Fuori da questo lotto, da fare dopo: `ui-datepicker`, `ui-multi-select`, `ui-autocomplete`, `ui-file-upload` (API più complesse).

Implementato (8 componenti, ognuno con spec e story):
- `ui-input-text` (pInputText, nativo), `ui-textarea` (pTextarea, nativo).
- `ui-input-number` (p-inputnumber, ngModel), `ui-password` (p-password, ngModel).
- `ui-checkbox` (p-checkbox, ngModel, etichetta a fianco), `ui-toggle-switch` (p-toggleswitch, ngModel, etichetta a fianco).
- `ui-radio-group` (p-radiobutton per opzione, `options: UiOption[]`), `ui-select` (p-select, `options: UiOption[]`).
- Tipi condivisi: `UiOption<T>` (`form/option.ts`), `toPrimeSize` (`form/prime-size.ts`).

Correzione a `BaseControl` durante la fase: lo stato `touched` è letto da `control.touched`, non da un flag interno. Aggiornamento tramite `control.events` (Angular 18+). Così l'errore compare anche con `markAllAsTouched()` del form.

Verifiche:
- Test: 44/44 verdi (11 file). Include il regressivo di `markAllAsTouched`.
- Lint della libreria pulito; `ng build ui` completato; build Storybook completato.

Attenzione per i componenti CVA di PrimeNG (ngModel): il valore arriva in modo asincrono. I test usano `settle()` (`form/testing/settle.ts`): `detectChanges`, `whenStable`, `detectChanges`. `p-inputnumber` aggiorna il modello al blur, non su ogni input.

## Fase 2 – completamento (4 componenti rimanenti)

Analisi API (`node_modules/primeng/types`):
- `ui-datepicker` → `p-datepicker` (CVA, `BaseInput<Date | Date[]>`): `[ngModel]` + `(ngModelChange)`. Input: `selectionMode` (single/multiple/range), `dateFormat`, `showIcon`, `showClear`, `showTime`/`timeOnly` (`hourFormat`), `minDate`/`maxDate`.
- `ui-multi-select` → `p-multiselect` (CVA): `[ngModel]`. Input: `options`, `optionLabel`, `optionValue`, `filter`, `display`(chip/comma), `placeholder`, `maxSelectedLabels`. Valore: `unknown[]`.
- `ui-autocomplete` → `p-autocomplete` (CVA): `[ngModel]`, output `completeMethod` (filtro). Il wrapper riceve `suggestions` e un output `search` con il testo digitato; la sottoclasse decide come filtrare (le suggestion sono input). Valore: `unknown`.
- `ui-file-upload` → `p-fileupload` NON è CVA. Usa `customUpload` e `mode="advanced"`: nessun upload da parte della libreria. `(onSelect)` → `emitChange(File[])`, `(onRemove)`/`(onClear)` → aggiornamento. Valore: `File[]`.

## Fase 3 – feedback

Analisi API:
- `ui-message` → `p-message`: input `severity` (info/success/warn/error/secondary/contrast), `closable`, `icon`, `variant`; testo via `ng-content`.
- `ui-skeleton` → `p-skeleton`: `shape` (rectangle/circle), `animation` (wave/none), `width`, `height`.
- `ui-progress-bar` → `p-progressbar`: `value` (0-100), `showValue`, `mode` (determinate/indeterminate), `color`.
- Notifiche: `p-toast` va montato una volta. Il wrapper `ui-toaster` lo rende, e `NotificationService` (wrapper di `MessageService`) espone `success/info/warn/error(summary, detail)`.
- Conferma: `p-confirmdialog` va montato una volta. Il wrapper `ui-confirm-dialog` lo rende, e `ConfirmService.ask({message, header, danger?})` restituisce `Promise<boolean>` (wrapper di `ConfirmationService`).
- `MessageService` e `ConfirmationService`: `provideUi()` li fornisce in modo esplicito (sicuro anche se PrimeNG li dichiara già `providedIn: root`; non ho verificato con certezza quale classe porti quale riga nel bundle).
- `ConfirmService.ask()` è una promise: la chiusura con X o Esc emette `reject` in PrimeNG, quindi la promise si risolve sempre a `false`.

Decisioni: Fase 3 completa in questo ciclo. Storybook per i servizi tramite un componente di demo nella story.

Esito Fase 2 completa: 60/60 test, lint pulito, build lib e Storybook completate. Nota: l'output `search` dell'autocomplete è stato rinominato `queryChange`, perché `search` è un evento DOM nativo (regola `no-output-native`).

## Esito finale Fase 2 e Fase 3

Fase 2 (12 componenti form): completata.
- Completati in questo ciclo: `ui-datepicker` (p-datepicker, ngModel), `ui-multi-select` (p-multiselect, ngModel), `ui-autocomplete` (p-autocomplete, ngModel, output `queryChange`), `ui-file-upload` (p-fileupload, NON CVA: `selectFiles`/`removeFile` → `emitChange`).

Fase 3 (feedback): completata.
- `ui-message` (p-message): severity `info|success|warn|error`, `closable`, `icon`.
- `ui-skeleton` (p-skeleton): `shape`, `animation`, `width`, `height`.
- `ui-progress-bar` (p-progressbar): `value`, `showValue`, `mode`.
- `NotificationService` + `ui-toaster` (p-toast): `success/info/warn/error(summary, detail?)`, `clear()`.
- `ConfirmService` + `ui-confirm-dialog` (p-confirmdialog): `ask({message, header?, acceptLabel?, rejectLabel?, danger?}): Promise<boolean>`.
- `provideUi()` fornisce `MessageService` e `ConfirmationService`.

Verifiche:
- Test: 75/75 verdi (20 file).
- Lint della libreria pulito; `ng build ui` completato; build Storybook completato.

Limiti dichiarati (dettagli in `CHECKLIST.md`):
- La chiusura del confirm dialog con X/Esc non è coperta da test UI: il comportamento (`reject` → `false`) è verificato solo nel sorgente PrimeNG.
- Il test di `clear()` verifica la chiamata al servizio, non la rimozione visiva del toast (animazione di uscita).

## Verifica Storybook

- Storybook 10 avviato in locale su `http://localhost:6006` (sessione corrente). Verificato con Playwright: 49/49 story caricate senza errori, dopo il fix di `preview.ts` (`provideUi()` via `applicationConfig`).
- Storybook avviato in locale su `http://localhost:6006` (sessione corrente).
- Licenza: PrimeNG 22 è sotto PrimeUI License e mostrava il banner "Invalid PrimeUI License". Decisione dell'utente: migrazione ad **Angular 21 + PrimeNG 21.1.10** (MIT). Banner sparito.
- Migrazione eseguita: `@angular/*` 21.x, `typescript` 5.9, `vitest` 4.x, `angular-eslint` 21, `ng-packagr` 21, builder libreria `@angular/build:ng-packagr` con `projects/ui/ng-package.json`. Peer della libreria allineate a Angular 21 e PrimeNG 21.
- Esiti dopo la migrazione: test 75/75, lint pulito, build libreria e Storybook completate, 49/49 story senza errori di console, 9/9 interazioni verificate (toast, confirm incl. Esc, select, checkbox, input).
- Aperto: nit estetico del font (serif di sistema) e il range `latest` per alcuni devDependencies. Vedi `CHECKLIST.md`.

## Fase 4 – dati (completata, export rimandato)

Esiti:
- `ui-paginator` (p-paginator): `first`, `rows`, `totalRecords`, `rowsPerPageOptions`, output `pageChange`.
- `ui-table<T>` (p-table via `TableModule`): colonne `UiColumn<T>[]`, ordinamento, paginazione, selezione `single|multiple` (`selection` model), filtro globale, lazy (`lazyLoad`), celle personalizzate con `<ng-template uiCell="id">` (directive `UiCellDirective`).
- `ui-data-view<T>` (p-dataview): layout `list|grid`, paginazione, lazy, elementi personalizzati con `<ng-template uiItem>` (directive `UiItemDirective`), fallback su `labelField`.
- `ui-tree<T>` (p-tree): nodi `UiTreeNode<T>`, selezione `single|multiple|checkbox` (`selection` model), filtro, output `nodeSelect`, `nodeExpand`, `nodeCollapse`.

Decisioni emerse durante l'implementazione:
- `ui-table` passa a PrimeNG una **copia** dei dati (`rowsData`): `p-table` ordina il `value` in place e modificava l'array dell'app.
- PrimeNG 21 non è standalone per la tabella: si importa `TableModule`. La DataView è standalone.
- Il template `list`/`grid` di `p-dataview` riceve l'**intera pagina** come `$implicit` (array): l'iterazione è nel wrapper.
- Filtro globale: PrimeNG applica il filtro dopo `filterDelay` (300 ms, debounce). I test lo attendono esplicitamente.
- Tree in modalità `single`: `onNodeSelect` è emesso in un `setTimeout` (comportamento di PrimeNG).

Verifiche:
- Test: 98/98 verdi (24 file). Lint pulito. Build libreria e Storybook completate.
- Storybook: 62/62 story senza errori di console. Interazioni verificate con Playwright (10/10): ordinamento, cambio pagina, selezione checkbox, cella personalizzata, espansione e selezione dell'albero, layout grid della DataView, paginatore.

Rimandato: export CSV della tabella (decisione utente).

## Fase 4 – piano iniziale (storico)

Decisione utente: l'export (CSV) è rimandato a una fase separata. Excel fuori scope.

Analisi API PrimeNG 21 (`node_modules/primeng/types`):
- `p-table`: input con decorator (non signal), output `EventEmitter` (`onLazyLoad`, `onPage`, `onSort`, `selectionChange`). Template con `<ng-template pTemplate="header|body">`. Lazy: `TableLazyLoadEvent` estende `LazyLoadMeta` (`first`, `rows`, `sortField`, `sortOrder`, `filters`, `globalFilter`).
- `p-paginator`: output `onPageChange` (`PaginatorState`: `first`, `rows`, `page`, `pageCount`).
- `p-dataview`: input `value`, `layout` ('list'|'grid'), `paginator`, `rows`, `first`, `totalRecords`, `lazy`, `sortField`, `sortOrder`.
- `p-tree`: input `value` (TreeNode[]), `selectionMode`, `selection` (ModelSignal), `filter`, `filterBy`, `loading`, `lazy`; output `onNodeSelect`, `onNodeExpand`, `onNodeCollapse`, `onNodeUnselect`.

Scelte:
- `ui-table<T>` con colonne dichiarative `UiColumn<T>[]` (`id`, `header`, `field?`, `sortable?`, `width?`, `align?`, `format?`). Celle personalizzate tramite `<ng-template uiCell="id" let-row>` proiettato (directive `UiCellDirective` con `ContentChildren`). Senza template: valore di `field` o `format(valore, riga)`.
- Modalità lazy: `lazy` + output `lazyLoad` con `{ first, rows, sortField, sortOrder, filters, globalFilter }`, `totalRecords` obbligatorio. Modalità client: ordinamento e paginazione di PrimeNG.
- Selezione: `selectionMode` (`single|multiple|null`), `selection` (input + output `selectionChange`).
- `ui-paginator`: wrapper di `p-paginator`, output `pageChange` con `{ first, rows, page, pageCount }`.
- `ui-data-view<T>`: `value`, `layout`, `paginator`, `rows`, `totalRecords`, `lazy`; item personalizzato via `<ng-template uiItem let-item>`.
- `ui-tree`: `value: UiTreeNode[]` (`key`, `label`, `data`, `icon?`, `children?`, `leaf?`), `selectionMode`, `selection` (two-way), `filter`. Output `nodeSelect`, `nodeExpand`, `nodeCollapse`.
- Test: integrazione con Angular, con signal per i dati mutati (zoneless).

Verifiche previste: test unitari per ciascun componente; lint; build libreria e Storybook; Playwright sulle story (caricamento, click header, cambio pagina, espansione nodo).

## Export CSV della tabella (completato)

Esito: test 105/105 verdi (25 file), lint pulito, build libreria e Storybook completate. Story `Data/UiTable/Exportable`. Verifica del click in Storybook con Playwright: non ancora eseguita (vedi CHECKLIST).

Decisioni (utente):
- In modalità lazy esporta solo la pagina corrente (le righe ricevute in `value`).

Scelte tecniche (mie, da rivedere):
- Modalità client: esporta tutte le righe filtrate (filtro globale) e ordinate, non solo la pagina. Fonte: `table().filteredValue ?? table().value`.
- Colonne esportate: quelle con `field` o `format`. Le colonne solo-template (`uiCell`) sono escluse.
- Valori: stessa stringa mostrata in tabella (`display`, quindi rispetta `format`).
- Formato: separatore `;`, UTF-8 con BOM (apertura corretta in Excel italiano), campi quotati se contengono `;`, `"` o newline.
- API: input `exportable` (mostra pulsante "Esporta CSV" sopra la tabella) e metodo pubblico `exportCsv(filename?)`. Funzione pura `toCsv` in `ui-table-csv.ts`, testabile senza DOM.
- Verifica: test unitari di `toCsv` e del componente (click → download), lint, build libreria e Storybook, story con pulsante.

## Fase 5 – overlay e layout (in corso: analisi e piano)

Analisi API (`node_modules/primeng/types`, PrimeNG 21):
- `p-dialog`: input decorator (`header`, `modal`, `closable`, `closeOnEscape`, `dismissableMask`, `draggable`, `resizable`, `breakpoints`), two-way `visible`, output `onShow`/`onHide`.
- `p-dynamicdialog` (servizio `DialogService.open(component, config)`): `config` tipizzato con `data`, `header`, `width`, `height`, `closeOnEscape`, `dismissableMask`; ritorna `DynamicDialogRef` con `onClose` (valore di ritorno).
- `p-drawer`: input signal `position` (`left|right|bottom|top|full`), `fullScreen`, `modal`, `closeOnEscape`, `dismissible`, `showCloseIcon`; two-way `visible`.
- `p-menu`: `model: MenuItem[]`, `popup`, input signal `appendTo`.
- `p-tabs`: `value` (ModelSignal `string|number`), `scrollable`, `lazy`; con `p-tablist`, `p-tab`, `p-tabpanels`, `p-tabpanel`.
- `p-stepper`: `value` (ModelSignal `number`), con `p-step`, `p-steplist`, `p-stepitem`, `p-stepcontent`, `p-steppanels`.
- `p-card`: `header`, `subheader`, template `header`/`title`/`subtitle`/`content`/`footer`.
- `p-breadcrumb`: `model: MenuItem[]`, `home: MenuItem`, output `onItemClick`.

Piano per lotti (ogni componente con spec e story, come nelle fasi precedenti):
- Lotto A (overlay): `ui-dialog` (p-dialog, two-way `visible`) + `DialogService` tipizzato (wrapper di `DialogService` di PrimeNG); `ui-drawer` (p-drawer).
- Lotto B (navigazione): `ui-menu` (p-menu, `MenuItem` tipizzato di libreria), `ui-tabs` (p-tabs), `ui-stepper` (p-stepper), `ui-breadcrumb` (p-breadcrumb).
- Lotto C (layout): `ui-card` (p-card), `ui-page-header` (presentazionale: titolo, sottotitolo, azioni via `ng-content`), `ui-app-shell` (layout con slot).

Decisione utente: `ui-app-shell` solo con slot (menu e voci fornite dall'app).

Scelte tecniche (mie, da rivedere):
- Lotto A: `ui-dialog` e `ui-drawer` con `visible` two-way (`model`). `DialogService` tipizzato: `open(component, {header, width, inputValues})` restituisce `UiDialogRef` con `result` (Promise) e `close(value)`. `DialogService` di PrimeNG va fornito in `provideUi()` (non è `providedIn: root`). Nessun host da montare: PrimeNG crea il dialog nel body.
- Lotto B: `UiMenuItem` di libreria (`label`, `icon`, `disabled`, `separator`, `items`, `command`), mappato su `MenuItem` di PrimeNG. Niente `routerLink`: la navigazione è `command` dell'app, così la libreria non dipende dal router. `ui-menu` solo inline (niente `popup`). `ui-tabs` e `ui-stepper` con contenuto per voce via `ng-template` con direttiva (come `uiCell`). `ui-breadcrumb` con output `itemClick`.
- Lotto C: `ui-card` su `p-card` (contenuto proiettato). `ui-page-header` presentazionale (titolo, sottotitolo, azioni via `ng-content`) con file `.css`. `ui-app-shell` a slot (`[uiShellHeader]`, `[uiShellSidebar]`, contenuto), layout a griglia in `.css`.

Esito Fase 5 (completata): 9 componenti, ognuno con spec e story.
- Lotto A: `ui-dialog`, `DialogService` (`open(component, options)` → `UiDialogRef`), `ui-drawer`.
- Lotto B: `ui-menu`, `ui-breadcrumb` (con `UiMenuItem`), `ui-tabs` (con `UiTabContentDirective`), `ui-stepper` (con `UiStepContentDirective`).
- Lotto C: `ui-card`, `ui-page-header` (con `.css`), `ui-app-shell` (slot, con `.css`).
- Verifiche: test 131/131 verdi (35 file), lint pulito, build libreria e Storybook completate.
- Verifica Storybook (Playwright, build statica, 9 story): 9/9 caricate senza errori di console; interazioni verificate: dialog chiuso con "Chiudi" e con X, drawer chiuso con X, cambio scheda in tabs, cambio passo in stepper. Screenshot ispezionati.

## Prossimo passo
Fase 5 verificata. Prossimo: Fase 6 (da definire con l'utente), oppure le voci aperte di CHECKLIST. Prossimo: Fase 5 (overlay e layout: `ui-dialog` + `DialogService` tipizzato, `ui-drawer`, `ui-menu`, `ui-tabs`, `ui-stepper`, `ui-card`, `ui-page-header`, `ui-breadcrumb`, `ui-app-shell`), poi l'export CSV della tabella come fase separata. Attendo conferma dell'utente sulla verifica dei componenti dati in Storybook.

## Fase 6 – componenti composti (in analisi)

Analisi (API già verificate in Fase 2 e Fase 5):
- Tutti i campi form della libreria (`ui-input-text`, `ui-textarea`, `ui-input-number`, `ui-password`, `ui-checkbox`, `ui-toggle-switch`, `ui-radio-group`, `ui-select`, `ui-multi-select`, `ui-datepicker`, `ui-autocomplete`, `ui-file-upload`) usano `BaseControl` con `[formControl]` o `ngModel`. Il form builder li può istanziare tramite `ng-container` con `ngComponentOutlet`-free template: un `@switch` su `field.type`.
- `ui-form-builder`: da definire lo schema (`UiFieldSchema[]`, unione discriminata per `type`) e la proprietà del `FormGroup`.
- `ui-search-bar`: `ui-input-text` + icona + output `search` con debounce (da decidere il tempo).
- `ui-empty-state`: presentazionale (icona, titolo, descrizione, azioni via `ng-content`), con `.css`.
- `ui-confirm-dialog` composito: da definire cosa aggiunge rispetto a `ui-confirm-dialog` esistente.

Domande aperte: vedi chat.

Decisioni (utente): `ui-form-builder` crea il `FormGroup` dallo schema (non lo riceve dall'app).

Scelte tecniche (mie, da rivedere):
- `UiFieldSchema` = unione discriminata per `type`, con base `{ key, label, required?, hint?, disabled?, initial?, validators? }`. Tipi: `text` (con `inputType`), `textarea`, `number`, `password`, `checkbox`, `toggle`, `select`, `radio`, `datepicker`, `multiselect`. Esclusi `autocomplete` e `file-upload`: richiedono callback o gestione file, fuori da questo lotto.
- `required: true` aggiunge `Validators.required`. I messaggi di errore restano quelli di `UI_VALIDATION_MESSAGES`.
- Il builder espone `form` (FormGroup, readonly), output `submitted` con il valore se valido, e metodo `reset()`. In submit invalido marca tutti i campi come toccati (gli errori compaiono).
- `ui-search-bar`: `ui-input-text` con `type="search"`, output `queryChange` con debounce di 300 ms (come il filtro della tabella), input `placeholder`, `initialQuery`.
- `ui-empty-state`: presentazionale (`title`, `description`, `icon`; azioni via `ng-content`), con `.css`.
- `ui-confirm-dialog` composito: da chiarire con l'utente (vedi chat).

Esito Fase 6 (completata): `ui-form-builder` (+ `UiFieldSchema`, `createForm`), `ui-search-bar`, `ui-empty-state`, `ConfirmReasonService` (conferma con motivo, dialog da `DialogService`). Test 149/149, lint pulito, build libreria e Storybook completate. Verifica Playwright delle 5 story: 5/5 OK (submit con validazione, debounce della ricerca, stato vuoto, conferma con motivo obbligatorio).

## Fase 7 – repository, CI, pubblicazione (completata)

Fatto:
- Repository privato `AngeloDotNet/frontend-components` creato su GitHub (l'URL era già in `projects/ui/package.json`).
- Git-flow: `main` e `develop` creati dal primo commit. Lavoro di fase su PR #2 (squash su `develop`), release su PR #5 (merge commit su `main`).
- Pubblicazione: il primo tentativo sul tag `0.1.0` è fallito (`prepublishOnly` da compilazione full, ng-packagr). Corretto con `compilationMode: "partial"` in `projects/ui/tsconfig.lib.json` (PR #6 su `develop`, PR #7 su `main`). Tag `0.1.0` spostato sul commit corretto (`d27944a`). Publish riuscito.
- Formato tag cambiato da `vX.Y.Z` a `X.Y.Z` (PR #4): `publish.yml` si attiva su tag `[0-9]*.[0-9]*.[0-9]*`.
- Branch di lavoro cancellati in locale. Quelli remoti da cancellare a mano (il hook blocca la cancellazione).
- Versioni `latest` fissate: `@chromatic-com/storybook` 5.6.0, `playwright` 1.65.1, `vite` 8.3.8 (quelle già nel lock file).
- `.github/workflows/ci.yml`: lint, test, build libreria, build Storybook su PR e push verso develop/main.
- `.github/workflows/publish.yml`: pubblicazione su GitHub Packages da tag `X.Y.Z` (senza `v`), con controllo che il tag corrisponda alla versione.
- `README.md` della libreria, `LICENSE` (MIT), `CONTRIBUTING.md`, `.gitattributes` (fine riga LF).

- Changesets (scelta utente): `@changesets/cli` 3.0.3 fissato, `.changeset/config.json` (baseBranch develop), workspace `projects/ui` nel `package.json` radice, `release.yml` che apre la PR "Version Packages" su push a develop.

Da fare:
- Storybook su GitHub Pages: il repository è privato, Pages richiede un piano GitHub che lo permetta.
- Verificare la licenza di PrimeNG (MIT) per i consumatori.

Decisione utente: `ui-confirm-dialog` composito = conferma con motivo.
Design (mio, da rivedere):
- `ConfirmReasonService.ask({ message, header?, acceptLabel?, rejectLabel?, danger?, reasonLabel?, reasonRequired? })` → `Promise<{ confirmed: boolean; reason?: string }>`. Usa `DialogService` (lotto A) per aprire il componente.
- `UiConfirmReasonDialog` (interno, non esportato come API d'uso): `ui-form-builder` con un campo `textarea` `reason`, pulsante di conferma (submit) e di annullamento. Il risultato torna tramite il callback `done` in `inputValues` (come da Fase 5).
- Chiusura con X o Esc: `confirmed: false`.
