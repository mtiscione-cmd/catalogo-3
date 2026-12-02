/*
   SERVIZIO DELLE PRENOTAZIONI
   Questo servizio conserva lo stato condiviso del carrello/
   prenotazioni usando i SIGNALS.

   Perché un servizio e non un componente?
   Perché la lista delle prenotazioni, il badge nell'header e
   il totale speso devono vedere GLI STESSI dati. Con
   providedIn: 'root' tutti ricevono la stessa istanza.

   Signal = contenitore reattivo di un valore.
   - signal(valoreIniziale)  -> crea lo stato
   - signal()                -> legge il valore
   - .set(nuovoValore)       -> sostituisce il valore
   - .update(fn)             -> calcola il nuovo valore dal precedente
   - .asReadonly()           -> espone lo stato senza permettere set/update
   - computed(fn)            -> valore derivato, si aggiorna da solo
   */

import { Injectable, computed, signal } from '@angular/core';
import { Prenotazione } from '../models/prenotazione';

@Injectable({
  providedIn: 'root',
})
export class PrenotazioniService {
  /* STATO PRIVATO
     _prenotazioni è modificabile solo dentro questo servizio.
     Il underscore è una convenzione: "property interna".
  */
  private readonly _prenotazioni = signal<Prenotazione[]>([]);

  /* STATO PUBBLICO IN SOLA LETTURA
     I componenti leggono prenotazioni() ma non possono chiamare
     .set(): le modifiche passano solo dai metodi del servizio.
     Questo evita aggiornamenti "sparsi" e non controllati.
  */
  readonly prenotazioni = this._prenotazioni.asReadonly();

  /** computed: numero di prenotazioni, ricalcolato automaticamente. */
  readonly numeroPrenotazioni = computed(() => this._prenotazioni().length);

  /** computed: somma dei totali di tutte le prenotazioni. */
  readonly totaleSpeso = computed(() =>
    this._prenotazioni().reduce((totale, prenotazione) => totale + prenotazione.totale, 0),
  );

  /* AZIONI */

  /**
   * Aggiunge una prenotazione.
   * Riceve tutti i dati tranne l'id: lo generiamo qui.
   * update() crea un NUOVO array (immutabilità): Angular capisce
   * che il signal è cambiato e aggiorna le viste.
   */
  aggiungi(prenotazione: Omit<Prenotazione, 'id'>): void {
    const nuovaPrenotazione: Prenotazione = {
      ...prenotazione,
      id: Date.now(),
    };

    this._prenotazioni.update((lista) => [...lista, nuovaPrenotazione]);
  }

  /** Rimuove una prenotazione filtrando l'array per id. */
  rimuovi(id: number): void {
    this._prenotazioni.update((lista) => lista.filter((prenotazione) => prenotazione.id !== id));
  }

  /**
   * Controlla se esiste già una prenotazione per un corso.
   * Serve al form per evitare doppioni e per mostrare un avviso.
   */
  isPrenotato(corsoId: number): boolean {
    return this._prenotazioni().some((prenotazione) => prenotazione.corsoId === corsoId);
  }
}
