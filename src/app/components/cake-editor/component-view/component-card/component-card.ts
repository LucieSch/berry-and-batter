import { Component, input, output } from '@angular/core';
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
  selectedByInput = input.required<boolean>();

  productAdded = output<Product>();
  productRemoved = output<Product>();

  cardClicked() {
    if (this.selectedByInput()) {
      this.productRemoved.emit(this.product());
    } else {
      this.productAdded.emit(this.product());
    }
  }
}
