/*
   AVVIO DELL'APPLICAZIONE
   main.ts è il punto di ingresso del progetto: è il primo file
   che viene eseguito dal browser.

   Qui non c'è HTML da scrivere: importiamo il componente radice
   App e la configurazione con i provider (router, lingua, ecc.)
   e chiediamo ad Angular di avviare tutto con
   bootstrapApplication.
   */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

/* bootstrapApplication crea l'applicazione a partire dal
   componente radice App e dai provider di appConfig.
   Se qualcosa va storto durante l'avvio, l'errore viene
   stampato in console: utile per capire problemi di
   configurazione o di caricamento dei file. */
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
