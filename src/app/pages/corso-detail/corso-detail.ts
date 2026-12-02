/*
   PAGINA DETTAGLIO CORSO
   Questa pagina è caricata in LAZY LOADING dalla route
   "corsi/:id" (vedi app.routes.ts).

   Il parametro :id arriva dall'URL. ActivatedRoute ci permette
   di leggerlo, poi cerchiamo il corso nel servizio.
   */

import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Corso } from '../../models/corso';
import { CorsiService } from '../../services/corsi.service';
import { PrenotaForm } from '../../components/prenota-form/prenota-form';

@Component({
  selector: 'app-corso-detail',
  imports: [CurrencyPipe, RouterLink, PrenotaForm],
  templateUrl: './corso-detail.html',
  styleUrl: './corso-detail.scss',
})
export class CorsoDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly corsiService = inject(CorsiService);

  /* Il corso può essere undefined: l'id nell'URL potrebbe
     non esistere. Il template gestisce entrambi i casi con @if. */
  protected readonly corso = signal<Corso | undefined>(undefined);

  constructor() {
    /* paramMap è un Observable: emette i parametri della route.
       Ci iscriviamo e aggiorniamo il signal corso.
       L'Observable della route si completa da solo quando il
       componente viene distrutto, quindi non serve unsubscribe. */
    this.route.paramMap.subscribe((parametri) => {
      const id = Number(parametri.get('id'));
      this.corso.set(this.corsiService.getCorsoById(id));
    });
  }
}
