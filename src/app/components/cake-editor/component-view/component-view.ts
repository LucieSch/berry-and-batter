import { Component, computed, inject, signal } from '@angular/core';
import { BakeryService } from '../../../services/bakery-service';
import { Cover, Decoration, Filling, Sponge } from '../../../..';
import { ComponentCard } from './component-card/component-card';

@Component({
  imports: [ComponentCard],
  selector: 'app-component-view',
  styleUrl: './component-view.css',
  templateUrl: './component-view.html',
})
export class ComponentView {
  private _bakeryService = inject(BakeryService);
  private _sponges = this._bakeryService.sponges;
  private _fillings = this._bakeryService.fillings;
  private _covers = this._bakeryService.covers;
  private _decorations = this._bakeryService.decorations;

  activeTab = signal<'sponges' | 'fillings' | 'covers' | 'decorations'>('sponges');
  displayedProducts = computed(() => {
    const activeTab = this.activeTab();
    switch (activeTab) {
      case 'sponges':
        return this._sponges();
      case 'fillings':
        return this._fillings();
      case 'covers':
        return this._covers();
      case 'decorations':
        return this._decorations();
    }
  });

  displaySponges() {
    this.activeTab.set('sponges');
  }

  displayFillings() {
    this.activeTab.set('fillings');
  }

  displayCovers() {
    this.activeTab.set('covers');
  }

  displayDecorations() {
    this.activeTab.set('decorations');
  }
}
