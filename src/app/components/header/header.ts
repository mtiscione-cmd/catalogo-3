/*
   HEADER
   Contiene logo e navigazione.
   Il numero di prenotazioni arriva dal PrenotazioniService:
   è un signal condiviso, quindi il badge si aggiorna da solo
   quando prenotiamo o annulliamo una lezione.
   */

import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PrenotazioniService } from '../../services/prenotazioni.service';

@Component({
  selector: 'app-header',
  // RouterLink = attributo per navigare senza ricaricare la pagina.
  // RouterLinkActive = aggiunge una classe al link attivo.
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly prenotazioniService = inject(PrenotazioniService);

  /* Signal letto dal template: numeroPrenotazioni() mostra il badge. */
  protected readonly numeroPrenotazioni = this.prenotazioniService.numeroPrenotazioni;

  /* Stato locale del menu mobile: false = chiuso, true = aperto. */
  protected readonly menuAperto = signal(false);

  protected toggleMenu(): void {
    this.menuAperto.update((aperto) => !aperto);
  }

  protected chiudiMenu(): void {
    this.menuAperto.set(false);
  }
}
