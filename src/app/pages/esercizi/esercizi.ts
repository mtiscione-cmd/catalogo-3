/*
   PAGINA ESERCIZI (API PUBBLICA)
   Questa pagina mostra esercizi caricati da wger.de.
   Il servizio gestisce richiesta, caricamento, errore e risultati;
   il componente gestisce solo la ricerca locale e la vista.
   */

import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { EserciziService } from '../../services/esercizi.service';

@Component({
  selector: 'app-esercizi',
  templateUrl: './esercizi.html',
  styleUrl: './esercizi.scss',
})
export class Esercizi implements OnInit {
  private readonly eserciziService = inject(EserciziService);

  /* Stati esposti dal servizio. */
  protected readonly esercizi = this.eserciziService.esercizi;
  protected readonly caricamento = this.eserciziService.caricamento;
  protected readonly errore = this.eserciziService.errore;

  /* Testo di ricerca locale: non richiama l'API a ogni lettera. */
  protected readonly filtro = signal('');

  /* Lista derivata: si aggiorna quando arrivano i dati o cambia
     il testo di ricerca. */
  protected readonly eserciziFiltrati = computed(() => {
    const testo = this.filtro().trim().toLowerCase();

    if (!testo) {
      return this.esercizi();
    }

    return this.esercizi().filter((esercizio) =>
      [esercizio.nome, esercizio.categoria, esercizio.attrezzatura, esercizio.muscoli]
        .join(' ')
        .toLowerCase()
        .includes(testo),
    );
  });

  ngOnInit(): void {
    // All'apertura della pagina chiediamo i dati al servizio.
    this.eserciziService.carica();
  }

  /** Legge il valore dell'input e aggiorna il signal del filtro. */
  protected aggiornaFiltro(event: Event): void {
    this.filtro.set((event.target as HTMLInputElement).value);
  }

  /** Riprova la richiesta dopo un errore. */
  protected riprova(): void {
    this.eserciziService.carica(true);
  }
}
