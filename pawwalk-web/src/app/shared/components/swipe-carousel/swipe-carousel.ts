import {
  Component,
  ElementRef,
  TemplateRef,
  contentChild,
  effect,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CarouselSlideContext } from '../../models/carousel-slide-context';

/** Touch-swipeable carousel (CSS scroll-snap) with arrows, dots and optional autoplay. */
@Component({
  selector: 'app-swipe-carousel',
  imports: [NgTemplateOutlet],
  templateUrl: './swipe-carousel.html',
  styleUrl: './swipe-carousel.scss',
  host: {
    '(mouseenter)': 'paused = true',
    '(mouseleave)': 'paused = false',
    '(focusin)': 'paused = true',
    '(focusout)': 'paused = false',
    '(touchstart)': 'paused = true',
  },
})
export class SwipeCarousel<T> {
  readonly items = input.required<T[]>();
  readonly autoplayMs = input(0);
  readonly ariaLabel = input('Carousel');

  protected readonly slideTemplate = contentChild.required<TemplateRef<CarouselSlideContext<T>>>(TemplateRef);
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  protected readonly activeIndex = signal(0);
  protected paused = false;

  constructor() {
    effect((onCleanup) => {
      const intervalMs = this.autoplayMs();
      if (intervalMs <= 0 || this.prefersReducedMotion()) {
        return;
      }
      const timerId = setInterval(() => {
        if (!this.paused) {
          this.next();
        }
      }, intervalMs);
      onCleanup(() => clearInterval(timerId));
    });
  }

  protected onScroll(): void {
    const track = this.track().nativeElement;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    this.activeIndex.set(atEnd ? this.items().length - 1 : Math.round(track.scrollLeft / this.slideStep()));
  }

  protected prev(): void {
    this.goTo(Math.max(this.activeIndex() - 1, 0));
  }

  protected next(): void {
    const track = this.track().nativeElement;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    this.goTo(atEnd ? 0 : this.activeIndex() + 1);
  }

  protected goTo(index: number): void {
    const track = this.track().nativeElement;
    track.scrollTo({ left: index * this.slideStep(), behavior: 'smooth' });
  }

  private slideStep(): number {
    const slides = this.track().nativeElement.children;
    if (slides.length < 2) {
      return (slides[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
    }
    return (slides[1] as HTMLElement).offsetLeft - (slides[0] as HTMLElement).offsetLeft;
  }

  private prefersReducedMotion(): boolean {
    return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }
}
