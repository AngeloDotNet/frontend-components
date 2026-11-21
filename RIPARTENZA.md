# RIPARTENZA: punto di ripresa

Documento di stato per riprendere il lavoro senza rifare l'analisi. Il piano completo è in `PIANO.md`, i problemi aperti e le deroghe in `CHECKLIST.md`, le regole di contribuzione in `CONTRIBUTING.md`.

Data di riferimento: 2026-11-21.

## 1. Dove siamo

| Fase | Stato |
|---|---|
| 0–4 Fondamenta, form, feedback, dati | completate (export CSV della tabella incluso, solo pagina corrente in lazy) |
| 5 Overlay e layout | completata |
| 6 Pattern compositi | completata |
| 7 Qualità e pubblicazione | completata: CI, release, pubblicazione |

Release pubblicata: `@angelodotnet/ui@0.1.0` su GitHub Packages (tag `0.1.0`, workflow `publish.yml` verde).

## 2. Flusso di lavoro e repository

- Repository privato `AngeloDotNet/frontend-components`. Branch: `main` (solo release), `develop` (integrazione), `feature/*` o `bugfix/*` da `develop`.
- Pull request con titolo Conventional Commits: squash su `develop`, merge commit da `develop` a `main`.
- Tag di rilascio nel formato `X.Y.Z`, senza `v`: il tag deve corrispondere a `projects/ui/package.json`.
- Changeset per ogni modifica alla libreria (`npm run changeset`), come da `.changeset/README.md`.
- Branch di lavoro già mergiati: cancellati in locale. Quelli remoti vanno cancellati dopo il merge.

## 3. Decisioni già prese (non riaprire)

- Owner GitHub `AngeloDotNet`. Scope npm `@angelodotnet/ui`. Registro `https://npm.pkg.github.com`.
- Monorepo Angular CLI: libreria in `projects/ui`, Storybook in `projects/ui/.storybook`.
- Stack: Angular 21 + PrimeNG 21.1.10 (MIT). PrimeNG 22 scartato per il banner "Invalid PrimeUI License".
- Standalone, signal `input()`/`output()`/`model()`, OnPush, zoneless. Prefisso `ui-`.
- L'app consumatrice non importa PrimeNG direttamente: i wrapper espongono API semantiche.
- `DialogService` tipizzato, `ui-form-builder` crea il `FormGroup`, `ConfirmReasonService` per la conferma con motivo, `ui-app-shell` solo slot.
- Changesets per versioni e changelog. Pubblicazione solo dal workflow su tag.

## 4. Stato tecnico (ultima verifica completa)

- Test: `npx ng test ui --watch=false` → 149/149.
- Lint: `npx ng lint ui` → pulito.
- Build libreria: `npx ng build ui` → OK. `dist/ui/package.json` senza `prepublishOnly` (il progetto usa `compilationMode: "partial"` in `projects/ui/tsconfig.lib.json`).
- Build Storybook: `npx ng run ui:build-storybook` → OK.

### Struttura libreria (`projects/ui/src/lib`)
- `core/provide-ui.ts`: `provideUi()` con tema Aura, animazioni, `MessageService`, `ConfirmationService`, `DialogService`.
- `form/`, `actions/`, `feedback/`, `data/`, `overlay/` (dialog, drawer), `navigation/` (menu, breadcrumb, tabs, stepper), `layout/` (card, page-header, app-shell), `composite/` (form-builder, search-bar, empty-state, confirm-reason).
- Barrel: `projects/ui/src/public-api.ts`.

## 5. Prossimi passi

- Storybook su GitHub Pages: non fatto, il repository è privato e Pages richiede un piano che lo consenta.
- Limiti e voci aperte: vedi `CHECKLIST.md`.
- Per una nuova release: modifica con changeset, PR su `develop`, PR "Version Packages" (la apre `release.yml`), merge su `main`, tag `X.Y.Z`.
