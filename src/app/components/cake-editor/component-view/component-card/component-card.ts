import { Component, input, output, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucidePlus } from '@ng-icons/lucide';
import { Product } from '../../../../..';

@Component({
  imports: [NgIcon],
  selector: 'app-component-card',
  providers: [provideIcons({ lucideCheck, lucidePlus })],
  styleUrl: './component-card.css',
  templateUrl: './component-card.html',
})
export class ComponentCard {
  product = input.required<Product>();
  onClick = output();

  selected = signal<boolean>(false);

  cardClicked() {
    this.selected.update((oldSelected) => !oldSelected);
    this.onClick.emit();
  }
}
