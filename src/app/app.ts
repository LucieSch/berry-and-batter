import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideAstroid, lucideBookOpen, lucideCake, lucideMicrowave } from '@ng-icons/lucide';

@Component({
  imports: [RouterOutlet, NgIcon],
  providers: [provideIcons({ lucideCake, lucideBookOpen, lucideMicrowave, lucideAstroid })],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('berry-and-batter');
}
