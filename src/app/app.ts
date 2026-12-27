import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideBookOpen,
  lucideCake,
  lucideCircleHelp,
  lucideMicrowave,
  lucideSparkles,
} from '@ng-icons/lucide';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIcon],
  providers: [
    provideIcons({
      lucideCake,
      lucideBookOpen,
      lucideMicrowave,
      lucideCircleHelp,
      lucideSparkles,
    }),
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
