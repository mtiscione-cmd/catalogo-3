/*
   MODELLO "ESERCIZIO"
   Rappresenta un esercizio mostrato nella pagina Esercizi.
   I dati arrivano dall'API pubblica wger.de e vengono convertiti
   in questa forma semplice, comoda per il template.
   */

export interface Esercizio {
  /** Identificativo dell'esercizio nell'API. */
  id: number;

  /** Nome dell'esercizio, preferibilmente in inglese. */
  nome: string;

  /** Categoria tradotta in italiano (es. "Gambe"). */
  categoria: string;

  /** Attrezzatura necessaria, oppure "Corpo libero". */
  attrezzatura: string;

  /** Muscoli coinvolti, presi dai dati dell'API. */
  muscoli: string;

  /** Descrizione breve, senza HTML e tagliata a 180 caratteri. */
  descrizione: string;

  /** Emoji usata come copertina della card. */
  emoji: string;
}

/* RISPOSTA DELL'API WGER
   Teniamo solo i campi che ci servono: l'API restituisce molti
   più dati (immagini, video, licenze, note, ecc.).
   */
export interface WgerRisposta {
  results: WgerEsercizio[];
}

export interface WgerEsercizio {
  id: number;
  category?: { name: string };
  muscles?: { name: string; name_en?: string }[];
  equipment?: { name: string }[];
  translations?: WgerTraduzione[];
}

export interface WgerTraduzione {
  language: number;
  name: string;
  description_source?: string;
}
