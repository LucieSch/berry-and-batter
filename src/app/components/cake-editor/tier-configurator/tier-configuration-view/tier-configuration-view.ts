import { Component, computed, inject, input, output } from '@angular/core';
import { CakeTier } from '../../../../../cakeBaking/api/cake-tier';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideTrash } from '@ng-icons/lucide';
import { CakeService } from '../../../../services/cake-service';

@Component({
  imports: [NgIcon],
  selector: 'app-tier-configuration-view',
  providers: [provideIcons({ lucideTrash })],
  styleUrl: './tier-configuration-view.css',
  templateUrl: './tier-configuration-view.html',
})
export class TierConfigurationView {
  private readonly _cakeService = inject(CakeService);

  tier = input.required<CakeTier>();
  selected = input.required<boolean>();

  tierView = computed(() => {
    this._cakeService.cakeRevision();
    const tier = this.tier();

    return {
      name: tier.getName(),
      sponges: tier.getSponge().elements(),
      fillings: tier.getFilling().elements(),
      decorations: tier.getDecoration().elements(),
      cover: tier.getCover(),
    };
  });

  deleted = output();

  deleteTier(event: MouseEvent) {
    event?.stopPropagation();
    this.deleted.emit();
  }
}
