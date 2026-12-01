import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';
import { RevealEffect } from '../models/reveal-effect';

/** Fades/slides an element in the first time it scrolls into view. */
@Directive({ selector: '[appReveal]' })
export class RevealOnScroll implements OnInit, OnDestroy {
  readonly revealEffect = input<RevealEffect>('up');
  readonly revealDelay = input(0);

  private readonly element: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    this.element.classList.add('reveal', `reveal--${this.revealEffect()}`);
    this.element.style.transitionDelay = `${this.revealDelay()}ms`;

    if (typeof IntersectionObserver === 'undefined') {
      this.element.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          this.element.classList.add('is-visible');
          this.observer?.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    this.observer.observe(this.element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
