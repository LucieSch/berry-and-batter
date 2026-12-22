import { Component, input, output } from '@angular/core';
import { CakeTier } from '../../../../../cakeBaking/api/cake-tier';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideTrash } from '@ng-icons/lucide';

@Component({
  imports: [NgIcon],
  selector: 'app-tier-configuration-view',
  providers: [provideIcons({ lucideTrash })],
  styleUrl: './tier-configuration-view.css',
  templateUrl: './tier-configuration-view.html',
})
export class TierConfigurationView {
  tier = input.required<CakeTier>();
  selected = input.required<boolean>();

  deleted = output();

  deleteTier(event: MouseEvent) {
    event?.stopPropagation();
    this.deleted.emit();
  }
}
