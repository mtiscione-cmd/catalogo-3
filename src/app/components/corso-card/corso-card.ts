/*
   CARD DI UN CORSO (componente figlio)
   Riceve i dati dal genitore tramite un INPUT e comunica un
   evento al genitore tramite un OUTPUT.

   input.required<Corso>()  -> il genitore DEVE passare [corso].
   output<Corso>()          -> emette un evento quando si clicca
                               "Prenota"; il genitore lo ascolta
                               con (prenota)="..."

   Il componente non conosce il router: non decide dove andare.
   Si limita a dire "questo corso è stato scelto".
   */

import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Corso } from '../../models/corso';

@Component({
  selector: 'app-corso-card',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './corso-card.html',
  styleUrl: './corso-card.scss',
})
export class CorsoCard {
  /** Dati del corso, obbligatori. Nel template si legge con corso(). */
  readonly corso = input.required<Corso>();

  /** Evento verso il genitore: invia l'intero corso. */
  readonly prenota = output<Corso>();
}
