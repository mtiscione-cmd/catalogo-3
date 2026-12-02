/*
   ROUTING DELL'APPLICAZIONE
   Ogni oggetto dell'array è una "route": quando l'URL corrisponde
   al path, Angular mostra il componente indicato dentro
   <router-outlet /> (che si trova in app.html).

   Due modi per caricare un componente:
   - component: il componente viene caricato subito, con l'app.
   - loadComponent: import() dinamico => LAZY LOADING.
     Il file viene scaricato solo quando l'utente visita la route.
     Lo usiamo per dettaglio, esercizi, prenotazioni e pagina 404.
   */

import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { CorsiList } from './pages/corsi-list/corsi-list';

export const routes: Routes = [
  // Pagina iniziale.
  { path: '', component: Home, title: 'Fitness Club — Home' },

  // Catalogo completo dei corsi.
  { path: 'corsi', component: CorsiList, title: 'Corsi — Fitness Club' },

  // Dettaglio di un singolo corso.
  // ":id" è un parametro dinamico: /corsi/3 => id = "3".
  {
    path: 'corsi/:id',
    loadComponent: () => import('./pages/corso-detail/corso-detail').then((m) => m.CorsoDetail),
    title: 'Dettaglio corso — Fitness Club',
  },

  // Esercizi caricati da un'API pubblica.
  {
    path: 'esercizi',
    loadComponent: () => import('./pages/esercizi/esercizi').then((m) => m.Esercizi),
    title: 'Esercizi — Fitness Club',
  },

  // Area personale con le prenotazioni.
  {
    path: 'prenotazioni',
    loadComponent: () => import('./pages/prenotazioni/prenotazioni').then((m) => m.Prenotazioni),
    title: 'Le mie prenotazioni — Fitness Club',
  },

  // "**" è la wildcard: cattura tutti gli URL non riconosciuti (404).
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
    title: 'Pagina non trovata — Fitness Club',
  },
];
