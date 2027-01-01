import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideBookOpen,
  lucideCake,
  lucideCircleHelp,
  lucideLayers,
  lucideSparkles,
} from '@ng-icons/lucide';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIcon],
  providers: [
    provideIcons({
      lucideCake,
      lucideBookOpen,
      lucideLayers,
      lucideCircleHelp,
      lucideSparkles,
    }),
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
