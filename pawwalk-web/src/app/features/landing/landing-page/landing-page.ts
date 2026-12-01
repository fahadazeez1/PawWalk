import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteUrl } from '../../../core/constants/routes';
import { Marquee } from '../../../shared/components/marquee/marquee';
import { Modal } from '../../../shared/components/modal/modal';
import { CtaBanner } from '../components/cta-banner/cta-banner';
import { FaqSection } from '../components/faq-section/faq-section';
import { HeroSection } from '../components/hero-section/hero-section';
import { HowItWorksSection } from '../components/how-it-works-section/how-it-works-section';
import { PricingSection } from '../components/pricing-section/pricing-section';
import { ServicesSection } from '../components/services-section/services-section';
import { TestimonialsSection } from '../components/testimonials-section/testimonials-section';
import { TrustSection } from '../components/trust-section/trust-section';
import { WalkerCtaSection } from '../components/walker-cta-section/walker-cta-section';
import {
  FAQ_ITEMS,
  HERO_HIGHLIGHTS,
  JOURNEY_STEPS,
  MARQUEE_ITEMS,
  PRICING_PLANS,
  SERVICE_TILES,
  TESTIMONIALS,
  TRUST_POINTS,
  WALKER_PERKS,
} from '../data/landing.content';

@Component({
  selector: 'app-landing-page',
  imports: [
    RouterLink,
    Marquee,
    Modal,
    HeroSection,
    ServicesSection,
    HowItWorksSection,
    TrustSection,
    PricingSection,
    TestimonialsSection,
    WalkerCtaSection,
    FaqSection,
    CtaBanner,
  ],
  templateUrl: './landing-page.html',
})
export class LandingPage {
  protected readonly heroHighlights = HERO_HIGHLIGHTS;
  protected readonly marqueeItems = MARQUEE_ITEMS;
  protected readonly serviceTiles = SERVICE_TILES;
  protected readonly journeySteps = JOURNEY_STEPS;
  protected readonly trustPoints = TRUST_POINTS;
  protected readonly pricingPlans = PRICING_PLANS;
  protected readonly testimonials = TESTIMONIALS;
  protected readonly walkerPerks = WALKER_PERKS;
  protected readonly faqItems = FAQ_ITEMS;
  protected readonly signupUrl = RouteUrl.signup;

  protected readonly areaModalOpen = signal(false);
  private readonly searchedArea = signal('');
  protected readonly areaLabel = computed(() => this.searchedArea() || 'you');

  protected onFindWalkers(area: string): void {
    this.searchedArea.set(area);
    this.areaModalOpen.set(true);
  }
}
