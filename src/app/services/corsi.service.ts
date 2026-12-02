/*
   SERVIZIO DEI CORSI
   Un servizio contiene logica riutilizzabile fuori dai componenti.
   Qui teniamo l'elenco dei corsi e i metodi per leggerlo.

   @Injectable({ providedIn: 'root' }) dice ad Angular di creare
   UNA SOLA istanza del servizio per tutta l'app (singleton):
   tutti i componenti che lo iniettano vedono gli stessi dati.

   Nota: in questo progetto i dati sono in un array locale.
   In un'app reale lo stesso servizio userebbe HttpClient per
   leggere un JSON o chiamare un'API, senza cambiare i componenti.
   */

import { Injectable } from '@angular/core';
import { CategoriaCorso, Corso, LivelloCorso } from '../models/corso';

@Injectable({
  providedIn: 'root',
})
export class CorsiService {
  /* DATI
     Array locale con 8 corsi. Ogni oggetto rispetta l'interfaccia
     Corso: se dimentichiamo una proprietà, TypeScript ci avvisa.
  */
  private readonly corsi: Corso[] = [
    {
      id: 1,
      nome: 'Total Body Force',
      categoria: 'Forza',
      livello: 'Intermedio',
      descrizione:
        'Allenamento completo con pesi e circuiti a corpo libero per tonificare tutto il corpo.',
      istruttore: 'Luca Bianchi',
      durata: 60,
      prezzo: 100000,
      orario: 'Lun · Mer · Ven — 18:30',
      postiTotali: 16,
      postiDisponibili: 12,
      emoji: '🏋️',
      evidenza: true,
    },
    {
      id: 2,
      nome: 'Powerful Legs',
      categoria: 'Forza',
      livello: 'Avanzato',
      descrizione:
        'Focus su gambe e glutei: squat, affondi e lavoro di forza con sovraccarico progressivo.',
      istruttore: 'Luca Bianchi',
      durata: 55,
      prezzo: 67777,
      orario: 'Mar · Gio — 19:30',
      postiTotali: 15,
      postiDisponibili: 9,
      emoji: '🦵',
      evidenza: false,
    },
    {
      id: 3,
      nome: 'HIIT Burn',
      categoria: 'Cardio',
      livello: 'Avanzato',
      descrizione:
        'Intervalli ad alta intensità per bruciare calorie e migliorare la resistenza in 45 minuti.',
      istruttore: 'Sara Rossi',
      durata: 45,
      prezzo: 10,
      orario: 'Mar · Gio — 19:00',
      postiTotali: 20,
      postiDisponibili: 8,
      emoji: '🔥',
      evidenza: true,
    },
    {
      id: 4,
      nome: 'Spin & Run',
      categoria: 'Cardio',
      livello: 'Base',
      descrizione: 'Bici e corsa a ritmo: lavoro cardio guidato, adatto anche a chi inizia.',
      istruttore: 'Sara Rossi',
      durata: 45,
      prezzo: 10,
      orario: 'Lun · Ven — 07:00',
      postiTotali: 18,
      postiDisponibili: 12,
      emoji: '🚴',
      evidenza: false,
    },
    {
      id: 5,
      nome: 'Yoga Flow',
      categoria: 'Mind & Body',
      livello: 'Base',
      descrizione:
        'Sequenze fluide, respirazione e mobilità per sciogliere le tensioni e ritrovare energia.',
      istruttore: 'Elena Conti',
      durata: 60,
      prezzo: 999999,
      orario: 'Lun · Mer — 09:00',
      postiTotali: 14,
      postiDisponibili: 10,
      emoji: '🧘',
      evidenza: true,
    },
    {
      id: 6,
      nome: 'Pilates Core',
      categoria: 'Mind & Body',
      livello: 'Intermedio',
      descrizione:
        'Controllo, postura e centro del corpo: esercizi mirati per addominali e schiena.',
      istruttore: 'Elena Conti',
      durata: 50,
      prezzo: 11,
      orario: 'Mar · Gio — 10:00',
      postiTotali: 12,
      postiDisponibili: 7,
      emoji: '🤸',
      evidenza: false,
    },
    {
      id: 7,
      nome: 'Functional Circuit',
      categoria: 'Functional',
      livello: 'Intermedio',
      descrizione:
        'Stazioni funzionali a tempo: forza, coordinazione e fiato in un unico allenamento.',
      istruttore: 'Marco Verdi',
      durata: 50,
      prezzo: 13,
      orario: 'Mar · Gio — 18:00',
      postiTotali: 12,
      postiDisponibili: 6,
      emoji: '⚡',
      evidenza: false,
    },
    {
      id: 8,
      nome: 'Boxe Fit',
      categoria: 'Functional',
      livello: 'Avanzato',
      descrizione:
        'Tecnica di base, sacco e lavoro a coppie per scaricare lo stress e migliorare la rapidità.',
      istruttore: 'Marco Verdi',
      durata: 45,
      prezzo: 13,
      orario: 'Mer · Ven — 20:00',
      postiTotali: 10,
      postiDisponibili: 5,
      emoji: '🥊',
      evidenza: false,
    },
  ];

  /* LETTURE */

  /** Restituisce tutto il catalogo. */
  getCorsi(): Corso[] {
    return this.corsi;
  }

  /** Cerca un corso per id. Se non lo trova restituisce undefined. */
  getCorsoById(id: number): Corso | undefined {
    return this.corsi.find((corso) => corso.id === id);
  }

  /** Solo i corsi da mostrare nella home. */
  getEvidenza(): Corso[] {
    return this.corsi.filter((corso) => corso.evidenza);
  }

  /** Elenco delle categorie, usato per popolare la select dei filtri. */
  getCategorie(): CategoriaCorso[] {
    return ['Forza', 'Cardio', 'Mind & Body', 'Functional'];
  }

  /** Elenco dei livelli, usato per popolare la seconda select. */
  getLivelli(): LivelloCorso[] {
    return ['Base', 'Intermedio', 'Avanzato'];
  }
}
