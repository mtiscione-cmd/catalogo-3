/*
   MODELLO "CORSO"
   Un modello descrive la forma dei dati che usiamo nell'app.
   In TypeScript le "interface" non generano codice a runtime:
   servono solo al compilatore (e a noi) per sapere quali
   proprietà ha un oggetto.

   Usiamo due "union type" per limitare i valori possibili:
   una categoria può essere SOLO una di quelle elencate.
   */

export type CategoriaCorso = 'Forza' | 'Cardio' | 'Mind & Body' | 'Functional';

export type LivelloCorso = 'Base' | 'Intermedio' | 'Avanzato';

export interface Corso {
  /** Identificativo univoco: lo usiamo nelle route e nel track di @for. */
  id: number;

  /** Nome mostrato nella card e nel dettaglio. */
  nome: string;

  /** Disciplina del corso: serve per i filtri. */
  categoria: CategoriaCorso;

  /** Difficoltà consigliata. */
  livello: LivelloCorso;

  /** Testo breve mostrato nella card. */
  descrizione: string;

  /** Nome dell'istruttore. */
  istruttore: string;

  /** Durata della lezione in minuti. */
  durata: number;

  /** Prezzo di una singola lezione, in euro. */
  prezzo: number;

  /** Giorni e orario della lezione, già formattati per la vista. */
  orario: string;

  /** Capienza massima della sala. */
  postiTotali: number;

  /** Posti ancora disponibili. */
  postiDisponibili: number;

  /** Emoji usata come "copertina" della card (nessuna immagine esterna). */
  emoji: string;

  /** true = il corso compare nella sezione "In evidenza" della home. */
  evidenza: boolean;
}
