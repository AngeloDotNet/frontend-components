# Changesets

Ogni modifica che cambia la libreria `@angelodotnet/ui` va registrata con un changeset:

```bash
npm run changeset
```

Scegli il tipo di versione (`patch`, `minor`, `major`) e scrivi una riga per il changelog. Il file creato va committato insieme alla pull request.

Quando la pull request arriva su `develop`, il workflow `release.yml` apre (o aggiorna) una PR "Version Packages" che alza la versione in `projects/ui/package.json` e scrive il changelog. Mergiando quella PR su `develop`, e poi `develop` su `main`, si può creare il tag `X.Y.Z` (senza `v`): il workflow `publish.yml` pubblica il pacchetto.
