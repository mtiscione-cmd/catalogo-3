/*
   PAGINA PRENOTAZIONI
   Legge lo stato condiviso dal PrenotazioniService.
   Non tiene una copia locale: legge direttamente i signal del
   servizio, così questa lista, il badge nell'header e il form
   restano sempre sincronizzati.
   */

import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PrenotazioniService } from '../../services/prenotazioni.service';

@Component({
  selector: 'app-prenotazioni',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './prenotazioni.html',
  styleUrl: './prenotazioni.scss',
})
export class Prenotazioni {
  private readonly prenotazioniService = inject(PrenotazioniService);

  /* Signal del servizio (sola lettura). */
  protected readonly prenotazioni = this.prenotazioniService.prenotazioni;
  protected readonly numero = this.prenotazioniService.numeroPrenotazioni;
  protected readonly totale = this.prenotazioniService.totaleSpeso;

  /* computed locale: somma dei partecipanti di tutte le prenotazioni. */
  protected readonly partecipantiTotali = computed(() =>
    this.prenotazioni().reduce((totale, prenotazione) => totale + prenotazione.partecipanti, 0),
  );

  /* Chiede conferma e poi delega l'eliminazione al servizio. */
  protected rimuovi(id: number): void {
    if (confirm('Vuoi annullare questa prenotazione?')) {
      this.prenotazioniService.rimuovi(id);
    }
  }
}
