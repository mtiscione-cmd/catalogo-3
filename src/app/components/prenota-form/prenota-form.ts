/*
   FORM DI PRENOTAZIONE (componente figlio)
   Riceve il corso dal genitore con input.required<Corso>().

   Argomenti del corso usati qui:
   - Reactive Forms: FormBuilder, FormGroup, FormControl, Validators
   - [formGroup] / formControlName nel template
   - signal per lo stato "inviato"
   - computed per totale e "già prenotato"
   - toSignal per leggere il numero di partecipanti in tempo reale
   - servizio condiviso per salvare la prenotazione
   */

import { Component, computed, inject, input, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs';
import { Corso } from '../../models/corso';
import { PrenotazioniService } from '../../services/prenotazioni.service';

@Component({
  selector: 'app-prenota-form',
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink],
  templateUrl: './prenota-form.html',
  styleUrl: './prenota-form.scss',
})
export class PrenotaForm {
  /** Il corso per cui stiamo prenotando (obbligatorio). */
  readonly corso = input.required<Corso>();

  private readonly fb = inject(FormBuilder);
  private readonly prenotazioniService = inject(PrenotazioniService);

  /** true dopo l'invio riuscito: mostra il messaggio di conferma. */
  protected readonly inviato = signal(false);

  /** Data minima selezionabile: oggi, in formato yyyy-mm-dd. */
  protected readonly dataMinima = new Date().toISOString().slice(0, 10);

  /* FORM REATTIVO
     Ogni campo è un FormControl con i suoi Validators.
     - required: obbligatorio
     - minLength(3): almeno 3 caratteri
     - email: formato email
     - min/max: partecipanti tra 1 e 10
     - requiredTrue: la checkbox deve essere spuntata
  */
  protected readonly form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    data: ['', [Validators.required]],
    partecipanti: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    accetta: [false, [Validators.requiredTrue]],
  });

  /* Il valore del campo partecipanti diventa un signal:
     così il totale si aggiorna mentre l'utente cambia il numero. */
  protected readonly partecipanti = toSignal(
    this.form.controls.partecipanti.valueChanges.pipe(
      startWith(this.form.controls.partecipanti.value),
    ),
    { initialValue: 1 },
  );

  /** Totale derivato: prezzo del corso × partecipanti. */
  protected readonly totale = computed(() => this.corso().prezzo * this.partecipanti());

  /* computed che legge lo stato del servizio: diventa true
     appena prenotiamo questo corso. */
  protected readonly giaPrenotato = computed(() =>
    this.prenotazioniService.isPrenotato(this.corso().id),
  );

  /* INVIO */
  protected prenota(): void {
    // Se il form non è valido, mostriamo gli errori e ci fermiamo.
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const corso = this.corso();
    const dati = this.form.getRawValue();

    // Salviamo la prenotazione nel servizio condiviso.
    this.prenotazioniService.aggiungi({
      corsoId: corso.id,
      corsoNome: corso.nome,
      nome: dati.nome,
      email: dati.email,
      data: dati.data,
      partecipanti: dati.partecipanti,
      totale: corso.prezzo * dati.partecipanti,
    });

    this.inviato.set(true);

    // Svuotiamo il form riportandolo ai valori iniziali.
    this.form.reset({
      nome: '',
      email: '',
      data: '',
      partecipanti: 1,
      accetta: false,
    });
  }
}
