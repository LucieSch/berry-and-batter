import { Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck } from '@ng-icons/lucide';

@Component({
  imports: [NgIcon],
  selector: 'app-stepper',
  providers: [provideIcons({ lucideCheck })],
  styleUrl: './stepper.css',
  templateUrl: './stepper.html',
})
export class Stepper {
  steps = input<string[]>([]);

  // Index of the currently acitve step
  currentStep = input(0);
}
