# CLAUDE.md — @angelodotnet/ui

## Scheda di avvio (compila questi, il resto viene dopo)
Per iniziare bastano otto campi, tutti più sotto: Profilo, Scopo, Tipo e Stato (sezione «Progetto»); Architettura backend e Database (sezione «Scelte architetturali»); i comandi di build e di test (sezione «Comandi»); Branch principale (sezione «Git»). Ogni altro campo con la dicitura «chiesto, non presunto» resta a segnaposto finché il lavoro non lo rende rilevante: allora Claude lo chiede, una domanda alla volta, e scrive la risposta qui. Un campo a segnaposto non è un errore.

## Regola inviolabile (prevale su tutto, sempre attiva)
Nel dubbio Claude **non decide in autonomia**: pone **una sola domanda alla volta** e **attende la risposta**, anche in plan mode e con `AskUserQuestion` (una domanda per chiamata). Il testo completo, con le eccezioni, è in `core.md` (sezione in testa e §6, punto 5), che prevale su questo riepilogo solo per i dettagli.

## Regole
I moduli sono in `.claude/rules/` e Claude Code li carica da solo. Sempre caricati: `core.md` (con le regole minime di Git, §5c), `lavoro.md` e `security.md`; nei profili standard e strutturato anche `workflow.md`, `qualita.md`, `git-flusso.md` e `documentazione.md`; `operativita.md` solo sui file `.github/**` (il profilo `mini` li sposta in `.claude/rules-optional/`; lo `standard` usa per quattro moduli le versioni brevi di `_template/rules-standard/`, con il testo completo in `.claude/rules-optional/dettaglio/`); `security-strutturato.md` solo nel profilo `strutturato`. Caricati solo sui file corrispondenti (`paths:` nell'intestazione): `contratto.md` (backend e frontend), `frontend.md`, `frontend-angular.md` e `frontend-sicurezza-test.md` (`**/*.{ts,html,css,scss}`, `angular.json`, `tsconfig*.json`), `blazor.md` (`**/*.{razor,razor.cs,razor.css}`; solo frontend Blazor), `backend.md`, `backend-regole.md`, `backend-architecture.md` e `backend-app.md` (`**/*.{cs,csproj,props}`), `operativita.md` (`**/.github/**`), `osservabilita.md` (`**/*.{cs,csproj,props}`, Dockerfile, compose, `observability/`), `security-backend.md` (come i moduli backend), `security-avanzata.md` (come i moduli backend, più `package.json`, i lock file, `.github/**`, Dockerfile, compose e `docs/dati-personali.md`) e le regole di sicurezza frontend sono nella §9 di `frontend.md`. I moduli opzionali stanno in `.claude/rules-optional/` (non si caricano) e si attivano spostandoli in `.claude/rules/` e annotandolo qui: `feature-workflow.md`, `backend-email.md`, `backend-infra.md`, `mobile.md` (solo se il progetto ha un client mobile), `docker.md` (solo su richiesta esplicita). Fa eccezione `git-pr-rilascio.md` (pull request, rilascio, skill), che resta sempre in `.claude/rules-optional/` e si legge con `Read` prima di una PR, un tag o un rilascio. Per verificare cosa è caricato: `/context`. Non aggiungere altri `.md` in `.claude/rules/` se non sono regole: vengono caricati tutti.

Con la sincronizzazione attiva per il progetto (`"sincronizzazione": true` nella sua voce di `~/.claude/kit-progetti.json`, spenta per default) le regole si allineano da sole all'avvio della sessione; le domande in sospeso si risolvono una alla volta con `/kit:regole` (caso C).

- **Versione delle regole copiate:** `core.md` v4.11 del 2026-12-23
- **Moduli rimossi o non attivati (fuori ambito):** sicurezza estesa, docker, backend, feature-workflow, backend-email, backend-infra

## Progetto
- **Profilo:** standard — `mini` (script, tool interno, prototipo) sposta in `.claude/rules-optional/` `workflow.md`, `qualita.md`, `git-flusso.md`, `documentazione.md`, `operativita.md`, `security-avanzata.md` e `security-strutturato.md`; `standard` sposta `security-strutturato.md`; `strutturato` tiene tutto in `.claude/rules/` (vedi `docs/adr/0001-profili.md`). Chiesto una volta; per un progetto nuovo si consiglia `standard` (ADR 0015); un progetto senza dichiarazione resta `strutturato`.
- **Default del profilo `mini`** (approvati dall'utente, `core.md` §6.5): con `mini` le voci marcate «chiesto, non presunto» prendono il default qui sotto, senza domanda, e il campo nel `CLAUDE.md` riporta il default. Restano da chiedere: Architettura backend, Database, Tecnologia frontend, Sviluppo mobile.
  - Sicurezza backend: nessuna (endpoint pubblici) · Esposizione OpenAPI: solo Development · ORM: EF Core · Validazione: FluentValidation · Database nei test: nessuno · Mock EF nei test unitari: no · Multi-tenancy: no · Soft delete: no · Cache: nessuna · File storage: non usato · Invio email: non previsto · Messaggistica: non usata · Job in background: non usati · Logging: provider standard .NET · Osservabilità: nessuna · Backup, RPO/RTO, DAST e SLO: nessuno (fuori ambito) · Registro immagini: non applicabile finché non si produce un'immagine · Retention dei log applicativi: rotazione predefinita · Eccezioni, CSP, JWT, sessione SPA, micro frontend, SSR, Tailwind: no/default · Preferenze, lingue, temi, browser: default delle regole.
- **Scopo:** libreria Angular di componenti riutilizzabili su PrimeNG, usata dalle applicazioni senza importare PrimeNG
- **Tipo:** solo frontend
- **Stato:** esistente — NON migrare né ristrutturare senza chiedere

## Scelte architetturali (decise una volta per progetto)
- **Architettura backend:** non applicabile (tipo)
- **Livelli Clean Architecture (se Clean):** non applicabile (tipo)
- **Entità di riferimento (solo se si usa `feature-workflow.md`):** non applicabile (tipo)
- **Modello del dominio (se Clean):** non applicabile (tipo)
- **Repository (Clean e Vertical Slice):** non applicabile (tipo)
- **Forma di handler/servizio:** non applicabile (tipo)
- **Specification pattern:** non applicabile (tipo)
- **Gestione errori/risultati:** non applicabile (tipo)
- **Validazione backend:** non applicabile (tipo)
- **Esposizione del documento OpenAPI:** non applicabile (tipo)
- **Versioni API:** non applicabile (tipo)
- **Tecnologia frontend:** Angular (regole in `frontend.md`)
- **Sviluppo mobile:** no
- **ORM:** non applicabile (tipo)
- **Database:** non applicabile (tipo)
- **Database nei test:** non applicabile (tipo)
- **Struttura degli unit test:** non applicabile (tipo)
- **Mock EF nei test unitari:** non applicabile (tipo)
- **Multi-tenancy:** non applicabile (tipo)
- **Retention dei dati personali per categoria:** non applicabile (tipo)
- **Soft delete:** non applicabile (tipo)
- **Sicurezza backend:** non applicabile (tipo)
- **Livello ASVS:** non applicabile (tipo)
- **Indirizzo pubblico e host ammessi:** non applicabile (tipo)
- **Utenti del database:** non applicabile (tipo)
- **Upload di file:** non applicabile (tipo)
- **Eccezioni a `npm ci --ignore-scripts`:** nessuna (vedi `security-avanzata.md`, «Supply chain»)
- **Limiti e rate limiting:** non applicabile (tipo)
- **Allerta sugli eventi di sicurezza:** non applicabile (tipo)
- **DAST (OWASP ZAP baseline):** non applicabile (tipo)
- **CSP della SPA statica:** [hash alla build con `autoCsp` (default) | nonce inserito dal server | deroga: ..] — `style-src`: [`'unsafe-inline'` solo per gli stili (deroga motivata, con la SPA statica) | nonce per richiesta (con `index.html` dinamico)] (vedi `security-backend.md`, «Protezione dell'API»)
- **Token JWT (se Identity e solo API):** non applicabile (tipo)
- **Granularità (se Identity):** non applicabile (tipo)
- **Sessione SPA (se c'è un frontend con autenticazione):** [cookie HttpOnly | BFF]
- **Cache:** non applicabile (tipo)
- **File storage:** non applicabile (tipo)
- **Invio email:** non applicabile (tipo)
- **Messaggistica:** non applicabile (tipo)
- **Job in background:** non applicabile (tipo)
- **Disaccoppiamento invio email:** non applicabile (tipo)
- **Outbox/retry email:** non applicabile (tipo)
- **Logging:** provider dietro `ILogger` [nessuno | Serilog | provider standard .NET | OpenTelemetry | combinazione: ..] (concordato, non presunto); se Serilog: sink [console | file | database | OTLP | ..], formato [template testuale | JSON | ..], livelli minimi [..], rotazione/retention file [..] (concordati, non presunti)
- **SMTP di prova (test/sviluppo):** non applicabile (tipo)
- **Preferenze utente (tema, fuso orario, consenso cookie):** [profilo a database | altra sede: .. (chiesta, non presunta)]
- **Lingue supportate:** [it, en] — lingua di default: [it]
- **Temi disponibili:** [light, dark, ...]
- **Tailwind:** non usato
- **SSR / PWA:** [no | sì: motivo]
- **Browser supportati:** [default delle regole globali | diverso: ...]

## Nomi e struttura
- **Solution:** non applicabile (tipo)
- **Namespace radice:** pacchetto npm `@angelodotnet/ui`
- **Cartelle:** libreria in `projects/ui` (sorgenti in `projects/ui/src/lib`), Storybook in `projects/ui/.storybook`
- **File di configurazione .NET:** non applicabile: nessun backend .NET, `NuGet.config` non copiato; `.editorconfig` è quello del progetto Angular
- **Prefisso selettori Angular:** `ui`
- **Naming file Angular:** senza suffisso `.component` (vedi «Eccezioni alle regole globali»); restano file `.ts`/`.html`/`.css`/`.spec.ts` separati
- **Micro frontend:** no

## Comandi
| Azione | Comando |
|---|---|
| Avvio ambiente locale (Redis, RabbitMQ; il DB è preesistente) | nessuno |
| Build backend | non applicabile (tipo) |
| Test backend | non applicabile (tipo) |
| Formattazione backend | non applicabile (tipo) |
| Audit pacchetti NuGet | non applicabile (tipo) |
| Avvio backend | non applicabile (tipo) |
| Installazione frontend | `npm ci --ignore-scripts` |
| Avvio frontend | `npm run storybook` (porta 6006; non c'è un'app di esempio) |
| Lint frontend | `npx ng lint ui` |
| Test unitari frontend | `npx ng test ui --watch=false` |
| Test frontend con copertura | nessuno script definito |
| Build di produzione frontend | `npx ng build ui` (Storybook: `npm run build-storybook`) |
| Formattazione frontend | `npx prettier --check .` |
| Audit pacchetti npm | `npm audit --omit=dev --audit-level=high` (blocca); `npm audit --audit-level=high` (informativo) |
| Controllo licenze | `[npx license-checker-rseidelsohn ... | dotnet nuget-license ...]` (licenze ammesse: ..; vedi `security-avanzata.md`, «Supply chain») |
| Test E2E | nessuno |
| Generazione client API | non applicabile (tipo) |
| Nuova migrazione EF | non applicabile (tipo) |

## Operatività
- **Deploy:** non Docker: pacchetto npm su GitHub Packages, pubblicato dal workflow `publish.yml` al tag `X.Y.Z`.
- **Registro immagini:** non applicabile (nessuna immagine)

## Git
- **Modello branch (git flow):** git flow completo con `develop`, obbligatorio in ogni progetto (`feature`/`bugfix`/`release` da `develop`, `hotfix` da `main`; vedi `git-flusso.md`) — Claude crea da solo il branch di lavoro quando serve, senza chiederti conferma; se `develop` manca, chiede se crearlo
- **Branch principale:** `main`
- **Strategia di merge:** come da `git-flusso.md` (squash verso `develop`, merge commit per ogni PR che coinvolge `main`)
- **Ticket nei branch/commit:** [no | sì, formato `ABC-123`]
- **Scope Conventional Commits ammessi:** [liberi | elenco: ..]
- **File della versione e changelog:** `projects/ui/package.json` + `projects/ui/CHANGELOG.md`, generati da Changesets (vedi «Eccezioni alle regole globali»); `README.md` si aggiorna a ogni step del piano
- **Lingua della documentazione (README.md, CHANGELOG.md):** italiano (anche il testo dei changeset)
- **Fine riga:** `.gitattributes` con `* text=auto eol=lf`
- **Hook pre-commit:** nessuno
- **Push, PR, tag, release ed esecuzione delle pipeline:** come da `git-flusso.md` («Integrazione GitHub»); issue, sub-issue, PR e rilasci con `gh` solo se installata (riga in «Eccezioni alle regole globali»).
- **Attribuzione Claude nei commit:** trailer Co-Authored-By

## Eccezioni alle regole globali
<!-- Ogni deroga va motivata. Se vuota, vale tutto il resto. -->
- **PrimeNG 21 al posto di Angular Material:** la libreria è costruita su PrimeNG. Mai PrimeNG 22; `primeicons` non oltre la 7, `@primeuix/themes` non oltre la 2. Da riesaminare prima di giugno 2027 (fine supporto di Angular 21).
- **File dei componenti senza suffisso `.component`:** il progetto è già coerente e la rinomina non cambia il comportamento.
- **Changelog solo da Changesets:** a ogni passo che modifica la libreria si aggiunge un changeset (`npm run changeset`); nessun `CHANGELOG.md` scritto a mano.
- **Template inline nei file `*.spec.ts` e nelle story dimostrative:** sono componenti host di prova o di demo, non codice della libreria; il relativo avviso dell'hook (`frontend.md` §2) è accettato.
- **Audit npm in CI:** blocca solo sulle dipendenze distribuite (`--omit=dev`); l'audit completo è informativo, perché restano vulnerabilità nelle dipendenze di sviluppo senza correzione in Angular 21. Da riesaminare insieme alla deroga su PrimeNG 21.
<!-- GitHub CLI: riga fissa letta dal hook guard-commands (git-flusso.md, «Integrazione GitHub»). Si scrive con la risposta dell'utente alla domanda unica per progetto, aggiungendo la data tra parentesi. Push e tag non la richiedono. -->
- **GitHub CLI (gh) installata:** sì (2026-12-23)
- **GitHub Project del repository:** sì (2026-12-23)

## Note per Claude
- L'app consumatrice non importa PrimeNG: i wrapper espongono API semantiche (`ui-*`).
- `.gitignore` esclude i file locali di Claude Code e i file `.env`.
