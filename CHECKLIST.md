# CHECKLIST – problemi trovati lavorando

## Da fare (decisioni tecniche rimandate)
- `@chromatic-com/storybook`, `playwright`, `vite` sono installati con `latest`: fissare versioni esatte in `package.json` (il hook core.md segnala il range `latest` su pacchetti con lock file).
- Avviso npm "install-scripts" su `msgpackr-extract` (dipendenza transitiva di Angular CLI). Non blocca la build; valutare con `npm install-scripts ls`.
- Nit estetico: il font di base delle story è un serif di sistema (Times). Lo Storybook non imposta un font: da definire nel preview (CSS globale o tema).
- Pubblicazione: la clausola di redistribuzione della PrimeUI License non si applica più (ora PrimeNG 21 è MIT), ma va verificato che la licenza MIT di PrimeNG 21 sia la sola che conta per i consumatori.

## Deroghe dichiarate
- Template inline nei file `*.spec.ts` e nelle stories demo (`toast.stories.ts`, `confirm.stories.ts`, `ui-message.stories.ts`): sono componenti host di prova o di demo, non codice di libreria. Avviso dell'hook frontend.md §2 accettato come deroga.
- `form/testing/settle.ts` sta dentro `lib/` ma non è esportato da `public-api.ts`: è solo helper di test.
- `npm audit`: una vulnerabilità moderata (glob/minimatch/pacote) raggiunta solo tramite `@angular/cli` e le sue dipendenze di sviluppo. Nessun codice della libreria, nessuna dipendenza di runtime. Il fix suggerito da npm è `npm audit fix --force`, che richiede un salto di major: non applicato, da riesaminare quando Angular CLI aggiorna la catena.

## Limiti di verifica (da confermare visivamente)
- `NotificationService.clear()`: testato come chiamata al servizio, non come rimozione visiva del toast (animazione di uscita).
- `provideUi()` fornisce `MessageService` e `ConfirmationService` esplicitamente. Non ho verificato con certezza quale riga del bundle `providedIn: root` appartenga a quale servizio: l'override esplicito è innocuo.

## Fase 5: note e limiti
- Storybook delle nuove story: verificato con Playwright (9/9, nessun errore di console, interazioni OK). Le story di menu, breadcrumb, card, page-header e app-shell sono verificate solo al caricamento, senza interazioni.
- `DialogService`: il componente aperto non riceve il `DynamicDialogRef` di PrimeNG (per non importare PrimeNG nell'app). Per chiudersi dall'interno, passare un callback in `inputValues`; dall'esterno si usa `UiDialogRef.close()`.
- `ui-dialog` e `ui-card`: nessuno slot di footer dedicato. I pulsanti vanno nel contenuto.
- `ui-menu`: una voce top-level con `items` è un gruppo (etichetta), come in `p-menu`. Menu a tendina annidati richiederebbero un altro componente (`p-tieredmenu`), fuori da questa fase.
- `ui-tabs`: il test richiede lo stub di `ResizeObserver` (non presente nell'ambiente di test), usato da PrimeNG in `TabList`. Stub locale nello spec.
- `ui-page-header`: nel test "sottotitolo assente" si ricrea il modulo di test dentro il `it`. Da riordinare in un host separato.
- `ui-app-shell`: larghezza sidebar fissa (`16rem`) nel `.css`. Da rendere configurabile con una variabile CSS, da decidere con il tema.
- Deroga: template inline nelle story demo e negli spec, come nelle fasi precedenti.

## Fase 7: note e limiti
- `npm audit`: dopo l'aggiunta di `@changesets/cli` le vulnerabilità moderate sono 30 (prima 1). Tutte nella catena di sviluppo (Angular CLI, ESLint, webpack-dev-server, strumenti npm). Il pacchetto pubblicato ha solo peer dependency. `npm audit --audit-level=high` passa. Il fix proposto da npm è `--force` con salti di major: non applicato. La CI non esegue `npm audit`: va deciso se aggiungerlo come controllo.
- La PR "Version Packages" creata con il `GITHUB_TOKEN` non fa partire la CI (limite di GitHub). Non ancora verificato su GitHub (nessun changeset dopo la 0.1.0): da verificare alla prima release con changeset.
- Workflow verificati su GitHub: `ci.yml` (PR #2–#7 verdi), `release.yml` (job passato su push a `develop`, nessuna PR creata perché non c'erano changeset), `publish.yml` (tag `0.1.0` verde dopo la correzione).
- Primo `publish.yml` fallito con `prepublishOnly` ("compiled in full compilation mode"): causa `compilationMode` non impostato in `projects/ui/tsconfig.lib.json`. Corretto. Lezione: verificare `dist/ui/package.json` prima del primo publish.
- Formato dei tag: da `vX.Y.Z` a `X.Y.Z` (PR #4). Il tag `0.1.0` iniziale è stato spostato dopo il fallimento: nessuna versione pubblicata due volte.
- Branch remoti di lavoro già mergiati (`feature/*`, `fix/*`): da cancellare a mano, il hook guard-commands blocca `git push --delete`. Il branch `dependabot/npm_and_yarn/...` ha la PR #1 aperta: da decidere.
- Storybook su GitHub Pages: non fatto. Il repository è privato e Pages richiede un piano che lo consenta.

## Fase 6: note e limiti
- `ui-form-builder` non supporta `ui-autocomplete` né `ui-file-upload`: richiedono callback o gestione file, fuori dallo schema.
- `ui-form-builder`: cambiare `fields` ricrea il form e azzera i valori. Lo schema va tenuto stabile (computed o costante).
- `ui-password`: il campo non occupa tutta la larghezza e l'icona dell'occhio resta lontana dal campo (visto nello screenshot del builder). Da correggere in `ui-password`.
- `ui-search-bar`: niente icona di ricerca (PrimeIcons non verificato nella libreria). Il tipo è `text`: `UiInputTextType` non include `search`.
- `ConfirmReasonService`: il motivo è un `textarea`, senza limite di lunghezza.
- Story `composite-confirmreason`: il risultato usa un `signal` (il progetto è zoneless: una proprietà semplice non aggiorna la vista).
- Build Storybook: avviso di dimensione dei chunk (`chunkSizeWarningLimit`), non bloccante. Da valutare in Fase 7.

## Export CSV: note e limiti
- Il pulsante "Esporta CSV" (`exportable`) non ha regole CSS dedicate: è allineato a sinistra sopra la tabella. Serve uno stile di layout, da decidere con il tema.
- Il click del pulsante e il download reale non sono coperti da test: il test verifica il contenuto del Blob via `exportCsv()`. Da verificare in Storybook (Playwright o a mano).
- Scelte di formato (`;`, BOM, colonne solo-template escluse) da confermare con l'utente.

## Fase 4: note e limiti
- Export CSV della tabella: rimandato per decisione utente, da fare in una fase separata.
- Template inline nei spec e nelle stories dei componenti dati (`ui-table`, `ui-data-view`, `ui-tree`, `ui-paginator`): componenti host di prova/demo, come per le fasi precedenti. Deroga dell'avviso frontend.md §2.
- Il filtro globale della tabella è debounced (300 ms, `filterDelay` di PrimeNG). Non esposto come input: se serve un ritardo diverso, aggiungere un input.
- Nelle story verificate con Playwright, le righe "propertyName*" / "This is a short description" comparivano nel primo `tbody` della pagina: sono la tabella degli argomenti della pagina Docs di Storybook (`sb-argstableBlock`), non la tabella di `ui-table`. Le verifiche vanno limitate a `#storybook-root`.
- Vulnerabilità `npm audit`: nessuna nuova dalla Fase 4.

## Risolti
- Fase 4, test di `ui-table`: il test di ordinamento mutava un array condiviso tra i test (PrimeNG ordina in place). Corretto nel componente (copia dei dati) con test di regressione.
- Fase 4, `ui-data-view`: i template `list`/`grid` ricevono l'array della pagina, non un elemento. Corretto il loop nel template.
- Fase 4, `ui-table`: `TableModule` al posto dei singoli componenti (non standalone in PrimeNG 21).
- Fase 4, story: `moduleMetadata` e tutti gli import delle story allineati a `@storybook/angular-vite` (lo stesso framework del builder). Prima `@storybook/angular`, che non risolveva nel bundle di Vite.
- **Licenza PrimeNG**: PrimeNG 22 è sotto PrimeUI License e mostrava il banner "Invalid PrimeUI License" in tutte le story. Decisione dell'utente: Angular 21 + PrimeNG 21.1.10, che ha licenza MIT (testo LICENSE.md verificato; il campo `license` su npm dice "SEE LICENSE IN LICENSE.md", fuorviante). Banner sparito, verificato in Storybook.
- **Migrazione Angular 22 → 21**: `@angular/*` e builder alla 21.x; `typescript` a `~5.9.3` (Angular 21 richiede `<6.0`); `vitest` e plugin alla 4.x (`@angular/build` 21 chiede vitest 4); `angular-eslint` 21.4.0; `ng-packagr` 21.2.7. `angular.json`: builder libreria `@angular/build:ng-packagr` (in Angular 21 `@angular/build:library` non esiste) e `projects/ui/ng-package.json` (nuovo). Rimosso il campo `exports` da `projects/ui/package.json` (lo genera ng-packagr). Rimossa la configurazione `development` con `compilationMode` (non accettata dal builder 21).
- **Import di tipi PrimeNG 21**: `ButtonVariant` e `MultiSelectDisplay` non sono più esportati. Sostituiti con tipi letterali locali.
- **Accesso alle proprietà del Button PrimeNG 21**: `severity`, `variant`, `size` sono proprietà semplici, non signal. I test aggiornati di conseguenza.
- Test verdi dopo la migrazione: 75/75. Lint pulito. Build libreria e Storybook completate.
- Storybook: `provideUi()` aggiunto in `projects/ui/.storybook/preview.ts` tramite `applicationConfig`. Prima: `NG0201 No provider for MessageService/ConfirmationService` e nessun tema PrimeNG.
- Verifica Storybook con Playwright: 49/49 story caricate senza errori; 9 interazioni verificate (toast successo ed errore, confirm con Annulla, Conferma ed Esc, select, checkbox, input). La chiusura con Esc risolve la promise a `false`: il dubbio precedente è chiuso.
- 404 su `vite-inject-mocker-entry.js`: file interno dell'addon `@storybook/addon-vitest`, non blocca il rendering. Benigno.
- Test di `ui-message` falliti: il test host usava una proprietà semplice per `severity`. In modalità zoneless Angular non rileva la mutazione. Il test ora usa un `signal`. Vale per tutti i test host.
- `search` in `ui-autocomplete` è un nome di evento DOM nativo (regola `no-output-native`): rinominato `queryChange`.
- Stories di esempio di Storybook rimosse dall'utente. Verificato: lint pulito, build Storybook completata.
- `debug-storybook.log` assente nella radice, verificato.
- BaseControl non rilevava l'errore se il form veniva marcato touched dall'esterno (`markAllAsTouched`): ora `errorText` legge `control.touched` e si aggiorna da `control.events`. Test di regressione aggiunto.
- Test dei componenti ngModel falliti: il valore PrimeNG arriva in modo asincrono. Aggiunto `settle()`.
- Test di `p-inputnumber` falliti: il modello si aggiorna al blur, non su `input`. Il test usa `blur`.
- Un comando shell con heredoc annidati è fallito (quoting): i file sono stati riscritti con lo strumento Write.
- `@primeuix/themes` è 3.1.1 con Angular 22; con PrimeNG 21 è 2.0.3 (la linea compatibile con `@primeuix/styles` 2.x).
- `ng build ui` richiedeva `ng-packagr` come devDependency; poi migrato al builder `@angular/build:ng-packagr`.
- Init di Storybook con `--skip-install`: `@storybook/angular-vite` non era installato. Risolto con `npm install`.
- ERESOLVE su `vitest`: risolto allineando `@types/node` a `^24`, poi Vitest alla linea 4 con Angular 21.
- `eslint.config.js` della radice: l'init di Storybook aveva aggiunto un `import` ESM in un file CJS. Convertito a `require` e collegata la config `storybook.configs['flat/recommended']`.
- BaseControl senza decoratore: Angular richiede `@Directive()` su una classe astratta che usa `input()`. Aggiunto.
- Lint: `@typescript-eslint/no-empty-function` su callback vuoti di BaseControl. Sostituiti con una funzione `noop` nominata.
- `addon-onboarding` rimosso da `projects/ui/.storybook/main.ts`.
- `storybook init` esce con codice 1 per un errore `wmic` non bloccante durante il controllo di sistema (Windows): Storybook risulta installato e la build passa.
- Errore nel piano: `@primeuix/themes` non era 22.3.0 (quella era la versione di `@angular/core`).
</content>
