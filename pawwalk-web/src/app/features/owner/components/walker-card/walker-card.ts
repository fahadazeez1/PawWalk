import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { AppConstant } from '../../../../core/constants/app.constants';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { ComingSoonService } from '../../../../shared/services/coming-soon.service';
import { WALKER_SKILL_LABELS } from '../../constants/owner.constants';
import { WalkerSummary } from '../../models/walker-summary';

const VISIBLE_SKILLS = 2;

@Component({
  selector: 'app-walker-card',
  imports: [CurrencyPipe, Avatar],
  templateUrl: './walker-card.html',
  styleUrl: './walker-card.scss',
})
export class WalkerCard {
  private readonly comingSoon = inject(ComingSoonService);

  readonly walker = input.required<WalkerSummary>();

  protected readonly currency = AppConstant.currency;
  protected readonly visibleSkills = computed(() =>
    this.walker().skills.slice(0, VISIBLE_SKILLS).map((skill) => WALKER_SKILL_LABELS[skill]),
  );
  protected readonly hiddenSkillCount = computed(() => Math.max(this.walker().skills.length - VISIBLE_SKILLS, 0));

  protected book(): void {
    this.comingSoon.notify(`Booking with ${this.walker().name.split(' ')[0]}`);
  }
}
