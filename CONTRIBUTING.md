# Come contribuire

## Flusso di lavoro (git-flow)

- `main`: solo release. Nessun commit diretto.
- `develop`: integrazione. Nessun commit diretto.
- `feature/<nome-breve>` (o `bugfix/<nome-breve>`): si crea da `develop`, si apre una pull request verso `develop`.

Il titolo della pull request segue Conventional Commits (`feat:`, `fix:`, `docs:`, ...): diventa il commit di squash su `develop`.

## Prima di aprire una pull request

```bash
npx ng lint ui
npx ng test ui --watch=false
npx ng build ui
npx ng run ui:build-storybook
```

La CI esegue gli stessi controlli su ogni pull request verso `develop` e `main`.

## Regole della libreria

- Componenti standalone, `OnPush`, signals per input e output. Niente NgModule.
- Prefisso selettore `ui-`.
- Template in file `.html` separati; stili in `.css` separati, quando servono.
- Ogni componente ha `.spec.ts` e `.stories.ts`, ed è esportato da `projects/ui/src/public-api.ts`.
- L'app consumatrice non deve importare PrimeNG: si espongono wrapper della libreria.

## Changeset

Ogni modifica che cambia la libreria va registrata con `npm run changeset` (tipo di versione e riga per il changelog). Il file va committato nella stessa pull request. Dettagli in `.changeset/README.md`.

## Pubblicazione

Solo dal workflow `publish.yml`, quando si pusha un tag `X.Y.Z` (senza `v`). Il tag deve corrispondere alla versione in `projects/ui/package.json`. Le versioni le alza la PR "Version Packages" aperta da `release.yml`.

## Dopo il merge

Dopo il merge, cancella il branch `feature/*` o `bugfix/*` sia in locale sia su GitHub. Non lasciare branch già mergiati.
