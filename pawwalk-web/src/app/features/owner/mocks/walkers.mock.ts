import { WalkerSummary } from '../models/walker-summary';

// Static walker list until GET /api/walkers/search exists.
export const WALKERS_MOCK: WalkerSummary[] = [
  {
    id: 201, name: 'Rahul Verma', avatarEmoji: '🧑🏽', tone: 'yellow', tagline: 'Big-dog whisperer, marathon walker',
    area: 'Sector 74, Noida', distanceKm: 0.6, rating: 4.9, reviewCount: 128, completedWalks: 412, experienceYears: 4,
    startingPriceInr: 99, verified: true, nextAvailableLabel: 'Today, 5:00 PM', languages: ['Hindi', 'English'],
    skills: ['LARGE_DOGS', 'REACTIVE_DOGS'], services: ['QUICK_STROLL', 'LONG_ADVENTURE', 'POTTY_BREAK'],
  },
  {
    id: 202, name: 'Priya Nair', avatarEmoji: '👩🏽', tone: 'pink', tagline: 'Puppy trainer & treat dispenser',
    area: 'Sector 75, Noida', distanceKm: 1.1, rating: 4.8, reviewCount: 96, completedWalks: 287, experienceYears: 3,
    startingPriceInr: 109, verified: true, nextAvailableLabel: 'Today, 6:30 PM', languages: ['English', 'Malayalam', 'Hindi'],
    skills: ['PUPPIES', 'MEDICATION'], services: ['PUPPY_PLAY', 'QUICK_STROLL', 'POTTY_BREAK'],
  },
  {
    id: 203, name: 'Arjun Singh', avatarEmoji: '👨🏻', tone: 'green', tagline: 'Slow walks for wise old souls',
    area: 'Sector 76, Noida', distanceKm: 1.4, rating: 4.7, reviewCount: 64, completedWalks: 198, experienceYears: 5,
    startingPriceInr: 89, verified: true, nextAvailableLabel: 'Tomorrow, 7:00 AM', languages: ['Hindi', 'Punjabi'],
    skills: ['SENIOR_DOGS', 'MEDICATION'], services: ['SENIOR_CARE', 'QUICK_STROLL', 'POTTY_BREAK'],
  },
  {
    id: 204, name: 'Sneha Kapoor', avatarEmoji: '👩🏻', tone: 'purple', tagline: 'Zoomies specialist. Will run with your dog.',
    area: 'Sector 62, Noida', distanceKm: 2.2, rating: 4.9, reviewCount: 152, completedWalks: 530, experienceYears: 6,
    startingPriceInr: 129, verified: true, nextAvailableLabel: 'Today, 7:30 PM', languages: ['English', 'Hindi'],
    skills: ['LARGE_DOGS', 'MULTI_DOG'], services: ['LONG_ADVENTURE', 'QUICK_STROLL'],
  },
  {
    id: 205, name: 'Imran Khan', avatarEmoji: '🧔🏽', tone: 'sky', tagline: 'Calm energy, great with nervous pups',
    area: 'Sector 50, Noida', distanceKm: 2.9, rating: 4.6, reviewCount: 41, completedWalks: 133, experienceYears: 2,
    startingPriceInr: 79, verified: true, nextAvailableLabel: 'Tomorrow, 8:00 AM', languages: ['Hindi', 'Urdu', 'English'],
    skills: ['REACTIVE_DOGS', 'SENIOR_DOGS'], services: ['POTTY_BREAK', 'QUICK_STROLL', 'SENIOR_CARE'],
  },
  {
    id: 206, name: 'Kavya Reddy', avatarEmoji: '👩🏾', tone: 'orange', tagline: 'Vet-science student who loves tiny dogs',
    area: 'Sector 137, Noida', distanceKm: 3.6, rating: 4.8, reviewCount: 57, completedWalks: 176, experienceYears: 2,
    startingPriceInr: 99, verified: true, nextAvailableLabel: 'Today, 8:00 PM', languages: ['English', 'Telugu'],
    skills: ['PUPPIES', 'MEDICATION', 'SENIOR_DOGS'], services: ['PUPPY_PLAY', 'SENIOR_CARE', 'POTTY_BREAK'],
  },
  {
    id: 207, name: 'Vikram Joshi', avatarEmoji: '👨🏽', tone: 'yellow', tagline: 'Weekend hiker, weekday walker',
    area: 'Sector 44, Noida', distanceKm: 4.1, rating: 4.5, reviewCount: 29, completedWalks: 88, experienceYears: 1,
    startingPriceInr: 79, verified: false, nextAvailableLabel: 'Tomorrow, 6:00 PM', languages: ['Hindi', 'English'],
    skills: ['LARGE_DOGS'], services: ['LONG_ADVENTURE', 'QUICK_STROLL'],
  },
  {
    id: 208, name: 'Meher Gill', avatarEmoji: '👩🏼', tone: 'green', tagline: 'Multi-dog pro. Two leashes, zero chaos.',
    area: 'Sector 18, Noida', distanceKm: 5.0, rating: 4.7, reviewCount: 73, completedWalks: 241, experienceYears: 4,
    startingPriceInr: 119, verified: true, nextAvailableLabel: 'Today, 9:00 PM', languages: ['Punjabi', 'Hindi', 'English'],
    skills: ['MULTI_DOG', 'LARGE_DOGS', 'PUPPIES'], services: ['QUICK_STROLL', 'LONG_ADVENTURE', 'PUPPY_PLAY'],
  },
];
