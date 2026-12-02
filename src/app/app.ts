/*
   COMPONENTE RADICE
   App è il componente che viene avviato da main.ts con
   bootstrapApplication(App, appConfig).

   Il suo template è il "guscio" di tutta l'app:
   header + <router-outlet /> + footer.
   Il router cambia solo il contenuto dell'outlet, mentre
   header e footer restano sempre visibili.
   */

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  // Per usare <app-header>, <app-footer> e <router-outlet>
  // nel template, i componenti/direttive devono stare in imports.
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
