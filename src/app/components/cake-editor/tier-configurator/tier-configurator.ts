import { Component, inject, OnInit, output } from '@angular/core';
import { CakeService } from '../../../services/cake-service';
import { BakeryService } from '../../../services/bakery-service';
import { TierConfigurationView } from './tier-configuration-view/tier-configuration-view';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { CakeTier } from '../../../..';

@Component({
  imports: [TierConfigurationView, NgIcon],
  selector: 'app-tier-configurator',
  providers: [provideIcons({ lucidePlus })],
  styleUrl: './tier-configurator.css',
  templateUrl: './tier-configurator.html',
})
export class TierConfigurator implements OnInit {
  private _bakeryService = inject(BakeryService);
  private _cakeService = inject(CakeService);
  cake = this._cakeService.cakeView;
  selectedTier: CakeTier | undefined;

  tierSelected = output<CakeTier>();

  ngOnInit(): void {
    if (!this.cake()) {
      const sponge = this._cakeService.copyProduct(this._bakeryService.sponges()[0]);
      const tier = this._cakeService.createCakeTier('Tier no. 1', '', sponge);
      this.select(tier);
      this._cakeService.createCake('Your New Cake', '', tier);
    }
  }

  select(tier: CakeTier) {
    this.selectedTier = tier;
    this.tierSelected.emit(tier);
  }

  deleteTier(tier: CakeTier) {
    if (this.cake() && this.cake()!.getCaketiers().elements().length > 1) {
      this._cakeService.removeTierFromCake(this.cake()!, tier);

      if (this.selectedTier === tier) {
        this.selectedTier = this.cake()!.getCaketiers().elements()[0];
      }
    }
  }

  addTier() {
    if (this.cake()) {
      const tierNum = this.cake()!.getCaketiers().elements().length + 1;
      const sponge = this._cakeService.copyProduct(this._bakeryService.sponges()[0]);
      const newTier = this._cakeService.createCakeTier('Tier no. ' + tierNum, '', sponge);
      this._cakeService.addTierToCake(this.cake()!, newTier);
    }
  }
}
