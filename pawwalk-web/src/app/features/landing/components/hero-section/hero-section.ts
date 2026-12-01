import { Component, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzInputModule } from 'ng-zorro-antd/input';
import { Button } from '../../../../shared/components/button/button';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { HeroHighlight } from '../../models/landing.models';

@Component({
  selector: 'app-hero-section',
  imports: [ReactiveFormsModule, NzInputModule, Button, RevealOnScroll],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSection {
  readonly highlights = input.required<HeroHighlight[]>();
  readonly findWalkers = output<string>();

  protected readonly searchForm = new FormGroup({
    location: new FormControl('', { nonNullable: true }),
  });

  protected submit(): void {
    this.findWalkers.emit(this.searchForm.controls.location.value.trim());
  }
}
