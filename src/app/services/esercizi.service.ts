/*
   SERVIZIO DEGLI ESERCIZI (HTTP)
   Questo servizio è il punto dedicato all'accesso all'API pubblica
   wger.de. Espone tre signal di sola lettura:

   - esercizi()     -> risultati caricati;
   - caricamento()  -> true mentre la richiesta è in corso;
   - errore()       -> messaggio leggibile se qualcosa va storto.

   Il componente non chiama HttpClient direttamente: chiede al
   servizio di caricare i dati e legge gli stati. In questo modo la
   logica HTTP resta separata dalla vista.
   */

import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, finalize, map, of, timeout } from 'rxjs';
import { Esercizio, WgerEsercizio, WgerRisposta } from '../models/esercizio';

@Injectable({
  providedIn: 'root',
})
export class EserciziService {
  private readonly http = inject(HttpClient);

  /* Endpoint pubblico: 12 esercizi con almeno una traduzione inglese.
     Non serve alcuna API key. In pagina preferiamo l'italiano, se c'è. */
  private readonly apiUrl = 'https://wger.de/api/v2/exerciseinfo/?language=2&limit=12';

  private readonly _esercizi = signal<Esercizio[]>([]);
  private readonly _caricamento = signal(false);
  private readonly _errore = signal<string | null>(null);

  readonly esercizi = this._esercizi.asReadonly();
  readonly caricamento = this._caricamento.asReadonly();
  readonly errore = this._errore.asReadonly();

  /**
   * Carica gli esercizi dall'API.
   * @param ricarica true quando l'utente preme "Riprova".
   */
  carica(ricarica = false): void {
    // Evita richieste doppie mentre una è già in corso.
    if (this._caricamento()) {
      return;
    }

    // Se i dati sono già presenti, non rifare la richiesta.
    if (!ricarica && this._esercizi().length > 0) {
      return;
    }

    this._caricamento.set(true);
    this._errore.set(null);

    this.http
      .get<WgerRisposta>(this.apiUrl)
      .pipe(
        // Se l'API non risponde entro 10 secondi, passiamo all'errore.
        timeout(10000),

        // Trasformiamo la risposta grezza in oggetti Esercizio.
        map((risposta) => (risposta.results ?? []).map((item) => this.converti(item))),

        // Qualsiasi errore (rete, timeout, risposta strana) diventa
        // un messaggio per l'utente, senza far crashare la pagina.
        catchError(() => {
          this._errore.set(
            'Non riesco a caricare gli esercizi. Controlla la connessione e riprova.',
          );
          return of([]);
        }),

        // In ogni caso, alla fine la pagina non è più in caricamento.
        finalize(() => this._caricamento.set(false)),
      )
      .subscribe((esercizi) => this._esercizi.set(esercizi));
  }

  /* CONVERSIONE DEI DATI
     L'API restituisce molti campi e traduzioni in più lingue.
     Preferiamo l'italiano (language = 13), poi l'inglese (2),
     poi la prima traduzione disponibile.
     */
  private converti(item: WgerEsercizio): Esercizio {
    const traduzioni = item.translations ?? [];
    const traduzione =
      traduzioni.find((t) => t.language === 13) ??
      traduzioni.find((t) => t.language === 2) ??
      traduzioni[0];

    const nome = traduzione?.name?.trim() || `Esercizio #${item.id}`;
    const categoria = this.categoriaItaliana(item.category?.name);

    const nomiAttrezzatura = (item.equipment ?? [])
      .map((equipment) => equipment.name)
      .filter((nome) => nome && !nome.toLowerCase().startsWith('none'));

    const attrezzatura = nomiAttrezzatura.length
      ? nomiAttrezzatura
          .slice(0, 2)
          .map((nome) => this.attrezzaturaItaliana(nome))
          .join(', ')
      : 'Corpo libero';

    const muscoli =
      (item.muscles ?? [])
        .slice(0, 3)
        .map((muscolo) => muscolo.name_en || muscolo.name)
        .join(', ') || 'Non specificati';

    const descrizione = this.pulisciTesto(traduzione?.description_source ?? '');

    return {
      id: item.id,
      nome,
      categoria,
      attrezzatura,
      muscoli,
      descrizione: descrizione || 'Descrizione non disponibile.',
      emoji: this.emojiCategoria(item.category?.name),
    };
  }

  /** Traduce le categorie inglesi dell'API in italiano. */
  private categoriaItaliana(categoria?: string): string {
    const mappa: Record<string, string> = {
      Abs: 'Addominali',
      Arms: 'Braccia',
      Back: 'Schiena',
      Calves: 'Polpacci',
      Cardio: 'Cardio',
      Chest: 'Petto',
      Legs: 'Gambe',
      Shoulders: 'Spalle',
    };

    return categoria ? (mappa[categoria] ?? categoria) : 'Altro';
  }

  /** Traduce i nomi più comuni dell'attrezzatura. */
  private attrezzaturaItaliana(nome: string): string {
    const mappa: Record<string, string> = {
      Barbell: 'Bilanciere',
      Dumbbell: 'Manubri',
      Kettlebell: 'Kettlebell',
      Bench: 'Panca',
      'Gym mat': 'Tappetino',
      'Pull-up bar': 'Sbarra',
      Cable: 'Cavo',
      Machine: 'Macchina',
      'Swiss ball': 'Fitball',
      Bodyweight: 'Corpo libero',
    };

    return mappa[nome] ?? nome;
  }

  /** Associa un'emoji alla categoria, solo come segno visivo. */
  private emojiCategoria(categoria?: string): string {
    const mappa: Record<string, string> = {
      Abs: '🧱',
      Arms: '💪',
      Back: '🪝',
      Calves: '🦶',
      Cardio: '❤️',
      Chest: '🫁',
      Legs: '🦵',
      Shoulders: '🏋️',
    };

    return categoria ? (mappa[categoria] ?? '🏃') : '🏃';
  }

  /** Toglie l'HTML dalla descrizione e la accorcia per la card. */
  private pulisciTesto(testo: string): string {
    const pulito = testo
      .replace(/<[^>]*>/g, ' ')
      .replace(/[*_#>`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    return pulito.length > 180 ? `${pulito.slice(0, 177).trim()}...` : pulito;
  }
}
