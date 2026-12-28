/**
 * Per-market data shared by DestinationCard, destinations index, and pricing table.
 * Rates now come from unified source at src/data/rates-unified.ts
 */
import { rates, getRate, needsHumanInput, type Rate } from './rates-unified';

export interface Destination {
  code: string;
  slug: string;
  name: string;
  flag: string;
  rates: Rate;
  // Silhouette SVG path for each market (centered 48x48 viewBox).
  silhouette: string;
  needsHumanInput: boolean;
}

const destinationMeta = [
  {
    code: 'in',
    slug: 'india',
    name: 'India',
    flag: 'in',
    silhouette:
      'M24 8c-6.6 0-12 5.4-12 12h0c0 4 1.6 7.6 4 10.2l4.8 12c1.6 4 5.2 4 6.8 0l4.8-12c2.4-2.6 4-6.2 4-10.2h0c0-6.6-5.4-12-12-12z',
  },
  {
    code: 'pk',
    slug: 'pakistan',
    name: 'Pakistan',
    flag: 'pk',
    silhouette:
      'M24 10c-7.7 0-14 6.3-14 14h0c0 4.4 1.7 8.4 4.5 11.2L14.5 38c1.6 4 5.3 4 6.9 0l4.4-11c2.8-2.8 4.5-6.8 4.5-11.2h0c0-7.7-6.3-14-14-14z',
  },
  {
    code: 'ph',
    slug: 'philippines',
    name: 'Philippines',
    flag: 'ph',
    silhouette:
      'M24 6c-7 0-13 5-13 13h0c0 3.9 1.5 7.5 4 10L16 32c1.5 3.8 5 3.8 6.5 0l4-10c2.5-2.5 4-6.1 4-10h0c0-7-6-13-13-13z',
  },
  {
    code: 'za',
    slug: 'south-africa',
    name: 'South Africa',
    flag: 'za',
    silhouette:
      'M24 9c-6.6 0-12 6-12 12h0c0 3.8 1.4 7.4 3.6 10l3.6 8c1.5 3.5 5 3.5 6.8 0l3.6-8c2.2-2.6 3.6-6.2 3.6-10h0c0-6-5.4-12-12-12z',
  },
  {
    code: 'zw',
    slug: 'zimbabwe',
    name: 'Zimbabwe',
    flag: 'zw',
    silhouette:
      'M24 8c-6 0-11 4.5-11 11h0c0 3.4 1.3 6.6 3.4 9l3.4 7c1.4 3.1 4.6 3.1 6 0l3.4-7c2-2.4 3.4-5.6 3.4-9h0c0-6-5-11-11-11z',
  },
  {
    code: 'gb',
    slug: 'united-kingdom',
    name: 'United Kingdom',
    flag: 'gb',
    silhouette:
      'M24 10c-7 0-13 6-13 12h0c0 4 1.6 7.8 4.2 10.6l4.2 10.4c1.4 3.5 4.7 3.5 6.2 0l4.2-10.4c2.6-2.8 4.2-6.6 4.2-10.6h0c0-6-6-12-13-12z',
  },
  {
    code: 'us',
    slug: 'united-states',
    name: 'United States',
    flag: 'us',
    silhouette:
      'M24 8c-7 0-13 5.5-13 12h0c0 4 1.6 7.6 4.2 10.2l4.3 10.8c1.4 3.5 4.7 3.5 6.1 0l4.3-10.8c2.6-2.6 4.1-6.2 4.1-10.2h0c0-6.5-6-12-13-12z',
  },
  {
    code: 'de',
    slug: 'germany',
    name: 'Germany',
    flag: 'de',
    silhouette:
      'M24 9c-6.6 0-12 5.6-12 12h0c0 3.8 1.5 7.3 3.8 9.9l3.8 9.1c1.4 3.4 4.8 3.4 6.2 0l3.8-9.1c2.3-2.6 3.8-6.1 3.8-9.9h0c0-6.4-5.4-12-12-12z',
  },
  {
    code: 'br',
    slug: 'brazil',
    name: 'Brazil',
    flag: 'br',
    silhouette:
      'M24 8c-7.2 0-13 5.8-13 12.5h0c0 4.1 1.6 7.8 4.2 10.5l4.4 10.2c1.4 3.3 4.8 3.3 6.2 0l4.4-10.2c2.6-2.7 4.2-6.4 4.2-10.5h0C34.4 13.8 28.6 8 24 8z',
  },
] as const;

export const destinations: Destination[] = destinationMeta.map((meta) => {
  const rate = getRate(meta.code);
  if (!rate) {
    throw new Error(`Missing rate for market ${meta.code}`);
  }
  return {
    code: meta.code,
    slug: meta.slug,
    name: meta.name,
    flag: meta.flag,
    rates: rate,
    silhouette: meta.silhouette,
    needsHumanInput: needsHumanInput(meta.code),
  };
});

export function getDestination(code: string): Destination | undefined {
  return destinations.find((d) => d.code === code);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}