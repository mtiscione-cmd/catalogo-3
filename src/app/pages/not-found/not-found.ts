/*
   PAGINA 404
   Viene mostrata dalla route wildcard "**" quando l'URL
   non corrisponde a nessuna pagina dell'app.
   */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFound {}
