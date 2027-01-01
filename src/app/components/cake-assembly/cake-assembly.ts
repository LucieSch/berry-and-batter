import { Component, inject, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowLeft, lucideArrowRight, lucidePlay, lucideRotateCcw } from '@ng-icons/lucide';
import { Stepper } from './stepper/stepper';
import { Router } from '@angular/router';

@Component({
  imports: [NgIcon, Stepper],
  selector: 'app-cake-assembly',
  providers: [provideIcons({ lucideArrowLeft, lucideArrowRight, lucidePlay, lucideRotateCcw })],
  styleUrl: './cake-assembly.css',
  templateUrl: './cake-assembly.html',
})
export class CakeAssembly {
  private _router = inject(Router);
  steps = ['Baking', 'Filling', 'Covering', 'Decorating'];
  currentStep = signal(0);

  descriptions: { [key: string]: { title: string; description: string } } = {
    Baking: {
      title: 'Baking the sponges',
      description: 'The cake sponges are prepared and baked for each tier.',
    },
    Filling: {
      title: 'Filling the layers',
      description:
        'Fillings are added between the sponge layers to create the individual cake tiers.',
    },
    Covering: {
      title: 'Covering the cake',
      description: 'Each tier is coated with its chosen frosting or covering.',
    },
    Decorating: {
      title: 'Adding the finishing touches',
      description: 'The final decorations are added to bring your cake design to life.',
    },
  };

  nextStep() {
    if (this.currentStep() < this.steps.length - 1) {
      this.currentStep.update((prevStep) => prevStep + 1);
    }
  }

  previousStep() {
    if (this.currentStep() > 0) {
      this.currentStep.update((prevStep) => prevStep - 1);
    }
  }

  restart() {
    this.currentStep.set(0);
  }

  viewRecipe() {
    this._router.navigate(['/recipe-editor']);
  }
}
