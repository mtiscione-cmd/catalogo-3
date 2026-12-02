# Fitness Club — progetto Angular

Applicazione per una palestra realizzata con **Angular 22** e componenti
**standalone**. Permette di consultare i corsi, filtrarli, vedere il dettaglio,
prenotare una lezione e gestire le proprie prenotazioni. In più, una pagina
**Esercizi** carica contenuti da un'API pubblica.

Il codice è commentato in italiano ed è pensato per coprire gli argomenti del
corso: componenti, input/output, event binding, control flow, signals, pipe,
routing, reactive forms, servizi e HTTP.

---

## 1. Cosa contiene

- **Home** con presentazione, numeri dinamici e corsi in evidenza.
- **Catalogo corsi** con ricerca per testo, filtro per categoria e livello.
- **Dettaglio corso** con informazioni complete e form di prenotazione.
- **Form reattivo** con validazione, messaggi di errore e totale aggiornato.
- **Le mie prenotazioni** con riepilogo, totale speso e annullamento.
- **Esercizi** caricati da wger.de, con ricerca, caricamento, errore e stato vuoto.
- **404** per gli URL non riconosciuti.
- Header e footer fissi; cambia solo il contenuto di `<router-outlet />`.

---

## 2. Installazione e avvio

Requisiti: **Node.js 22+**. Angular CLI è già tra le dipendenze locali del progetto.

```bash
npm install
npm start
```

Poi apri **http://localhost:4200**.

Altri comandi:

```bash
npm run build     # build di produzione in dist/
npx ng serve      # equivalente a npm start
```

> Per consegnare il progetto non includere `node_modules/` né `dist/`.

---

## 3. API e configurazioni

### API pubblica usata

La pagina **Esercizi** usa l'API REST pubblica di **wger.de**:

```text
https://wger.de/api/v2/exerciseinfo/?language=2&limit=12
```

- Non serve **API key**.
- Non servono variabili d'ambiente o file di configurazione.
- Serve una connessione a internet.
- L'API abilita CORS, quindi può essere chiamata direttamente dal browser.
- I nomi degli esercizi restano nella lingua originale dell'API; categorie e
  attrezzature più comuni vengono tradotte in italiano.
- I contenuti sono distribuiti con licenza **CC BY-SA**; la pagina mostra
  l'attribuzione a wger.de.

La chiamata è gestita da `EserciziService` con `HttpClient` e mostra tre stati:
**caricamento**, **errore con pulsante Riprova** e **nessun risultato**.

### Dati locali

Per rendere la demo stabile e prevedibile:

- il catalogo dei corsi è in un array dentro `CorsiService`;
- le prenotazioni sono in memoria dentro `PrenotazioniService` e si perdono
  ricaricando la pagina.

Non è richiesto un backend.

---

## 4. Route principali

| URL             | Pagina       | Caricamento |
| --------------- | ------------ | ----------- |
| `/`             | Home         | immediato   |
| `/corsi`        | Catalogo     | immediato   |
| `/corsi/:id`    | Dettaglio    | lazy        |
| `/esercizi`     | Esercizi     | lazy        |
| `/prenotazioni` | Prenotazioni | lazy        |
| URL sconosciuto | 404          | lazy        |

Il routing è definito in `src/app/app.routes.ts` e collegato in
`src/app/app.config.ts` con `provideRouter`. Header e footer restano visibili;
il router cambia solo il contenuto dell'outlet.

---

## 5. Struttura essenziale

```text
src/app/
├── app.config.ts        → provider: router, HttpClient, locale it-IT
├── app.routes.ts        → mappa delle pagine
├── models/
│   ├── corso.ts         → Corso, categorie e livelli
│   ├── prenotazione.ts  → Prenotazione
│   └── esercizio.ts     → Esercizio + tipi della risposta wger
├── services/
│   ├── corsi.service.ts         → catalogo locale
│   ├── prenotazioni.service.ts  → stato condiviso con signals
│   └── esercizi.service.ts      → HTTP + caricamento/errore/risultati
├── components/
│   ├── header/          → navigazione e badge prenotazioni
│   ├── footer/
│   ├── corso-card/      → input corso + output prenota
│   └── prenota-form/    → form reattivo di prenotazione
└── pages/
    ├── home/
    ├── corsi-list/
    ├── corso-detail/
    ├── esercizi/        → API pubblica
    ├── prenotazioni/
    └── not-found/
```

---

## 6. Argomenti coperti

- **Componenti standalone** con responsabilità separate.
- **Input/output** tra genitore e figlio (`CorsoCard`, `PrenotaForm`).
- **Event binding** per click, submit e ricerca.
- **Control flow** `@if`, `@else if`, `@else`, `@for`, `@empty`, `track`.
- **Signals** e **computed** per stato locale e valori derivati.
- **Pipe** `currency` e `date`, con locale italiano.
- **Routing** con `routerLink`, parametri `:id`, wildcard e lazy loading.
- **Reactive Forms** con validazione e messaggi di errore.
- **Servizi e dependency injection** con `providedIn: 'root'`.
- **HTTP** con `HttpClient`, gestione di caricamento, errore e assenza di dati.
- **TypeScript** con modelli tipizzati e union type.

---

## 7. Scelte e limiti

- Niente login/guard: l'area prenotazioni è pubblica.
- Niente NgRx: per questa dimensione bastano servizi con signals.
- Niente Angular Material: UI minimale in SCSS.
- Le prenotazioni non aggiornano i posti disponibili nel catalogo.
- Possibili sviluppi: salvare le prenotazioni in `localStorage`, aggiungere
  autenticazione, spostare i corsi su un'API e aggiungere test.
