/*
   MODELLO "PRENOTAZIONE"
   Rappresenta una lezione prenotata dall'utente.
   Salviamo anche alcuni dati "copiati" dal corso (nome e totale)
   così la lista delle prenotazioni può essere mostrata senza
   dover cercare di nuovo il corso per id.
   */

export interface Prenotazione {
  /** Identificativo della prenotazione (lo generiamo al momento dell'acquisto). */
  id: number;

  /** Id del corso prenotato: collega la prenotazione al catalogo. */
  corsoId: number;

  /** Nome del corso, copiato per comodità nella vista. */
  corsoNome: string;

  /** Dati inseriti dall'utente nel form. */
  nome: string;
  email: string;

  /** Data della lezione in formato ISO (yyyy-mm-dd), come arriva dall'input date. */
  data: string;

  /** Numero di partecipanti prenotati. */
  partecipanti: number;

  /** Totale calcolato: prezzo del corso × partecipanti. */
  totale: number;
}
