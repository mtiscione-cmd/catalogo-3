/*
   CONFIGURAZIONE DELL'APPLICAZIONE
   app.config.ts definisce i "provider", cioè i servizi e le
   funzionalità disponibili in tutta l'app.
   main.ts avvia l'app con bootstrapApplication(App, appConfig).
   */

import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';
import { routes } from './app.routes';

/* Registriamo i dati della lingua italiana.
   Serve per formattare prezzi e date in formato italiano:
   es. 12,00 € invece di €12.00 e "lunedì" invece di "Monday". */
registerLocaleData(localeIt);

export const appConfig: ApplicationConfig = {
  providers: [
    // Cattura gli errori globali del browser e li mostra in console.
    provideBrowserGlobalErrorListeners(),

    // Abilita HttpClient per leggere l'API pubblica degli esercizi.
    provideHttpClient(withFetch()),

    // Collega il router alle route e riporta la pagina in cima
    // a ogni navigazione (utile quando si cambia pagina).
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),

    // Imposta l'italiano come lingua predefinita per pipe come date e currency.
    { provide: LOCALE_ID, useValue: 'it-IT' },
  ],
};
