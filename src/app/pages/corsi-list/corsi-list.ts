/*
   PAGINA ELENCO CORSI
   Qui vediamo insieme:
   - Reactive Forms per i filtri;
   - toSignal per trasformare i valori del form in un signal;
   - computed per ricalcolare la lista filtrata;
   - @for ... @empty per mostrare le card o lo stato vuoto.

   PERCHÉ toSignal?
   I Reactive Forms non sono signal: valueChanges è un Observable
   RxJS. toSignal lo converte in un signal, così possiamo usarlo
   dentro computed() e la lista si aggiorna da sola a ogni
   cambio di filtro.
   */

import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { startWith } from 'rxjs';
import { CorsoCard } from '../../components/corso-card/corso-card';
import { CorsiService } from '../../services/corsi.service';
import { Corso } from '../../models/corso';

@Component({
  selector: 'app-corsi-list',
  imports: [ReactiveFormsModule, CorsoCard],
  templateUrl: './corsi-list.html',
  styleUrl: './corsi-list.scss',
})
export class CorsiList {
  private readonly corsiService = inject(CorsiService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  /* Opzioni delle select, lette dal servizio. */
  protected readonly categorie = this.corsiService.getCategorie();
  protected readonly livelli = this.corsiService.getLivelli();

  /* FORM DEI FILTRI
     nonNullable = i campi non possono diventare null.
     I valori iniziali sono stringhe vuote / "Tutte" / "Tutti".
  */
  protected readonly filtri = this.fb.nonNullable.group({
    testo: '',
    categoria: 'Tutte',
    livello: 'Tutti',
  });

  /* Converte valueChanges in un signal.
     startWith(...) fa emettere subito i valori iniziali,
     così la lista è completa già al primo caricamento. */
  private readonly valoriFiltri = toSignal(
    this.filtri.valueChanges.pipe(startWith(this.filtri.getRawValue())),
    { initialValue: this.filtri.getRawValue() },
  );

  /* LISTA FILTRATA (valore derivato)
     computed si ricalcola quando cambia valoriFiltri().
     Applichiamo tre filtri: testo, categoria, livello.
  */
  protected readonly corsiFiltrati = computed(() => {
    const { testo = '', categoria = 'Tutte', livello = 'Tutti' } = this.valoriFiltri();
    const ricerca = testo.trim().toLowerCase();

    return this.corsiService.getCorsi().filter((corso) => {
      const corrispondeTesto =
        ricerca === '' ||
        corso.nome.toLowerCase().includes(ricerca) ||
        corso.istruttore.toLowerCase().includes(ricerca) ||
        corso.categoria.toLowerCase().includes(ricerca);

      const corrispondeCategoria = categoria === 'Tutte' || corso.categoria === categoria;
      const corrispondeLivello = livello === 'Tutti' || corso.livello === livello;

      return corrispondeTesto && corrispondeCategoria && corrispondeLivello;
    });
  });

  /** Riporta il form ai valori iniziali. */
  protected resetFiltri(): void {
    this.filtri.reset({
      testo: '',
      categoria: 'Tutte',
      livello: 'Tutti',
    });
  }

  /** Naviga al dettaglio del corso scelto dalla card. */
  protected apriCorso(corso: Corso): void {
    this.router.navigate(['/corsi', corso.id]);
  }
}
