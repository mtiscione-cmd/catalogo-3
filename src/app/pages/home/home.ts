/*
   PAGINA HOME
   È la pagina più "vetrina". Usa:
   - il CorsiService per leggere i corsi in evidenza;
   - il Router per navigare al dettaglio quando una card
     emette l'output "prenota";
   - @for per ripetere le card.

   I numeri (corsi, discipline, istruttori) sono calcolati dai
   dati, non scritti a mano: se aggiungiamo un corso, i numeri
   si aggiornano da soli.
   */

import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CorsoCard } from '../../components/corso-card/corso-card';
import { CorsiService } from '../../services/corsi.service';
import { Corso } from '../../models/corso';

@Component({
  selector: 'app-home',
  imports: [CorsoCard, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly corsiService = inject(CorsiService);
  private readonly router = inject(Router);

  /* Corsi mostrati nella sezione "In evidenza". */
  protected readonly corsiInEvidenza = this.corsiService.getEvidenza();

  /* Numeri dinamici mostrati nella hero. */
  protected readonly numeroCorsi = this.corsiService.getCorsi().length;
  protected readonly numeroCategorie = this.corsiService.getCategorie().length;
  protected readonly numeroIstruttori = new Set(
    this.corsiService.getCorsi().map((corso) => corso.istruttore),
  ).size;

  /* Quando una card emette (prenota), apriamo il dettaglio del corso.
     Il form di prenotazione si trova proprio in quella pagina. */
  protected apriCorso(corso: Corso): void {
    this.router.navigate(['/corsi', corso.id]);
  }
}
