import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteUrl } from '../../../../core/constants/routes';
import { ProgressRing } from '../../../../shared/components/progress-ring/progress-ring';
import { ComingSoonService } from '../../../../shared/services/coming-soon.service';
import { ProfileCompletionItem } from '../../models/profile-completion-item';

@Component({
  selector: 'app-profile-completion-card',
  imports: [RouterLink, ProgressRing],
  templateUrl: './profile-completion-card.html',
  styleUrl: './profile-completion-card.scss',
})
export class ProfileCompletionCard {
  private readonly comingSoon = inject(ComingSoonService);

  readonly items = input.required<ProfileCompletionItem[]>();
  readonly percent = input.required<number>();
  readonly showProfileLink = input(false);

  protected readonly profileUrl = RouteUrl.owner.profile;
  protected readonly isComplete = computed(() => this.percent() >= 100);
  protected readonly pendingCount = computed(() => this.items().filter((item) => !item.done).length);

  protected completeItem(item: ProfileCompletionItem): void {
    this.comingSoon.notify(item.label);
  }
}
