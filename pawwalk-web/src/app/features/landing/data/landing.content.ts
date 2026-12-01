import { FaqItem } from '../../../shared/models/faq-item';
import {
  HeroHighlight,
  JourneyStep,
  PricingPlan,
  ServiceTile,
  Testimonial,
  TrustPoint,
  WalkerPerk,
} from '../models/landing.models';

// NOTE: Prices and testimonials below are launch placeholders. Replace with approved pricing and real reviews before going live.

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  { emoji: '🪪', label: 'ID-verified walkers' },
  { emoji: '📍', label: 'Live walk tracking' },
  { emoji: '📸', label: 'Photo report every walk' },
];

export const MARQUEE_ITEMS: string[] = [
  '🐾 Verified walkers',
  '📍 Live tracking',
  '📸 Walk pupdates',
  '💸 Walks from ₹69',
  '🦴 Treat-approved',
  '🏙️ Noida & Gurugram',
  '🐶 Zoomies guaranteed',
];

export const SERVICE_TILES: ServiceTile[] = [
  { emoji: '🌳', title: 'Potty Break', description: 'A quick 15-min sniff-and-go for busy days.', priceLabel: 'from ₹69', tone: 'sky' },
  { emoji: '🐕', title: 'Quick Stroll', description: '30 mins around the block. Sniffs included.', priceLabel: 'from ₹99', tone: 'yellow', badge: 'Most booked' },
  { emoji: '🦮', title: 'Long Adventure', description: 'A full hour for high-energy zoomie machines.', priceLabel: 'from ₹179', tone: 'green' },
  { emoji: '🐶', title: 'Puppy Playtime', description: 'Gentle walks + play for little ones learning the leash.', priceLabel: 'from ₹99', tone: 'pink' },
  { emoji: '🐕‍🦺', title: 'Senior Pup Care', description: 'Slow, patient walks for the wise old souls.', priceLabel: 'from ₹99', tone: 'purple' },
  { emoji: '🏠', title: 'Pet Sitting', description: 'In-home care while you travel. Coming soon!', priceLabel: 'soon', tone: 'orange', badge: 'Coming soon' },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  { emoji: '📍', title: 'Drop your location', description: 'Tell us your sector or society. We only show walkers who serve your area.', tone: 'yellow' },
  { emoji: '🙋', title: 'Pick your walker', description: 'Compare verified profiles, ratings and prices. Choose who vibes with your pup.', tone: 'pink' },
  { emoji: '📲', title: 'Track it live', description: 'Get arrive, start and finish updates, with the live route during the walk.', tone: 'green' },
  { emoji: '📸', title: 'Get the pupdate', description: 'A walk report with photos, distance and mood lands right after.', tone: 'purple' },
];

export const TRUST_POINTS: TrustPoint[] = [
  { emoji: '🪪', title: 'Verified humans only', description: 'Every walker submits ID and is reviewed by our team before they can take bookings.' },
  { emoji: '📍', title: 'Tracking only when walking', description: 'Location is shared only during an active walk, and it stops the moment the walk ends.' },
  { emoji: '🔒', title: 'Your info stays private', description: "Pet health notes and your address are only visible to the walker you've booked." },
  { emoji: '🐕', title: 'One household per walk', description: "Your dog gets full attention. No surprise group walks unless you've said yes." },
  { emoji: '⭐', title: 'Rate every walk', description: 'Honest reviews after completed walks keep the community top-notch.' },
  { emoji: '🆘', title: 'Help when it matters', description: 'Report an issue from any booking and our support team steps in.' },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    emoji: '🌳',
    name: 'Potty Break',
    price: '₹69',
    duration: '15 min',
    features: ['Quick relief walk', 'Arrive + finish updates', 'Fresh water top-up'],
    tone: 'sky',
  },
  {
    emoji: '🐕',
    name: 'Quick Stroll',
    price: '₹99',
    duration: '30 min',
    features: ['Neighbourhood walk', 'Live tracking', 'Photo walk report', 'Rate your walker'],
    tone: 'yellow',
    popular: true,
  },
  {
    emoji: '🦮',
    name: 'Long Adventure',
    price: '₹179',
    duration: '60 min',
    features: ['Extra-long sniff time', 'Live tracking', 'Photo + mood report', 'Perfect for big energy'],
    tone: 'green',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  { quote: 'Bruno literally waits at the door now. The photo reports are my favourite notification.', ownerName: 'Ananya', petName: 'Bruno', area: 'Sector 62, Noida', emoji: '🐕', tone: 'yellow' },
  { quote: 'WFH calls + a husky = chaos. PawWalk fixed my 1 PM problem for less than my coffee budget.', ownerName: 'Rohit', petName: 'Storm', area: 'DLF Phase 3, Gurugram', emoji: '🐺', tone: 'pink' },
  { quote: 'Loved that I could see the walker profile and reviews before booking. Felt super safe.', ownerName: 'Meera', petName: 'Coco', area: 'Sector 50, Noida', emoji: '🐩', tone: 'green' },
  { quote: 'Our senior lab needs slow walks. The walker was so patient with him.', ownerName: 'Kabir', petName: 'Max', area: 'Sushant Lok, Gurugram', emoji: '🦮', tone: 'purple' },
  { quote: 'Live tracking = zero anxiety. I watched the whole route from office.', ownerName: 'Sana', petName: 'Mochi', area: 'Sector 137, Noida', emoji: '🐶', tone: 'sky' },
  { quote: 'Booked in a minute, walker showed up on time, Pluto came back zonked. 10/10.', ownerName: 'Arjun', petName: 'Pluto', area: 'Golf Course Rd, Gurugram', emoji: '🐕‍🦺', tone: 'orange' },
];

export const WALKER_PERKS: WalkerPerk[] = [
  { emoji: '⏰', label: 'Pick your own hours' },
  { emoji: '📍', label: 'Choose your service area' },
  { emoji: '💸', label: 'Track every rupee you earn' },
  { emoji: '🐶', label: 'Literally hang out with dogs' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How are walkers verified?',
    answer: 'Walkers submit identity details and experience, and our team reviews every application before approval. Only approved walkers can appear in search or accept bookings.',
  },
  {
    question: 'Which areas do you serve right now?',
    answer: "We're starting with select sectors in Noida and Gurugram, and we'll add more neighbourhoods as our walker community grows.",
  },
  {
    question: 'How long is a walk?',
    answer: 'Choose from 15, 30 or 60 minutes. You pick the duration, date and time when you book.',
  },
  {
    question: 'Can I track the walk live?',
    answer: 'Yes. During an active walk you can see status, elapsed time and the route. Tracking stops automatically when the walk ends.',
  },
  {
    question: 'When is my booking confirmed?',
    answer: 'Your request is confirmed once the walker accepts it and payment goes through. You see the full price breakdown before you confirm.',
  },
  {
    question: 'What if I need to cancel?',
    answer: 'You can cancel from your bookings. The cancellation terms for your booking are shown upfront, before you confirm.',
  },
  {
    question: "Is my pet's information safe?",
    answer: "Health notes, special needs and your address are only visible to the walker you've booked, and only when needed for the walk.",
  },
  {
    question: 'Will my dog be walked with other dogs?',
    answer: 'By default, every walk is for one household only, so your pup gets full attention.',
  },
  {
    question: 'How do I become a walker?',
    answer: "Sign up as a walker, complete your profile, set your area and availability, and submit verification. Once approved, you'll start receiving requests.",
  },
];
