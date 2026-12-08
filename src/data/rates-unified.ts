/**
 * Unified rates data source — single source of truth for all market rates.
 * Used by pricing, destinations, rate preview, and all product pages.
 * Rates are in $ per minute for landline/mobile and $ per SMS.
 * Duplicate rates across markets are flagged as NEEDS_HUMAN_INPUT.
 */
export interface Rate {
  landline: number;
  mobile: number;
  sms: number;
  name: string;
  _needsHumanInput?: boolean;
}

/**
 * All rates indexed by country code.
 * NOTE: India (in) and Pakistan (pk) have identical rates — flagged for human review.
 */
export const rates: Record<string, Rate> = {
  us: { landline: 0.0015, mobile: 0.0015, sms: 0.0075, name: 'United States' },
  uk: { landline: 0.0020, mobile: 0.0085, sms: 0.0075, name: 'United Kingdom' },
  in: { landline: 0.0018, mobile: 0.0018, sms: 0.0050, name: 'India', _needsHumanInput: true },
  pk: { landline: 0.0018, mobile: 0.0018, sms: 0.0050, name: 'Pakistan', _needsHumanInput: true },
  de: { landline: 0.0025, mobile: 0.0120, sms: 0.0075, name: 'Germany' },
  br: { landline: 0.0030, mobile: 0.0150, sms: 0.0100, name: 'Brazil' },
  ph: { landline: 0.0030, mobile: 0.0050, sms: 0.0040, name: 'Philippines' },
  za: { landline: 0.0022, mobile: 0.0100, sms: 0.0030, name: 'South Africa' },
  zw: { landline: 0.0025, mobile: 0.0120, sms: 0.0035, name: 'Zimbabwe' },
  gb: { landline: 0.0020, mobile: 0.0085, sms: 0.0075, name: 'United Kingdom' },
};

export const maxRate = Math.max(...Object.values(rates).map(r => r.mobile));

/**
 * Returns rates for a given market code, flagging if NEEDS_HUMAN_INPUT.
 */
export function getRate(code: string): Rate | undefined {
  return rates[code];
}

/**
 * Returns true if the rate for this market requires human input verification.
 */
export function needsHumanInput(code: string): boolean {
  return !!rates[code]?._needsHumanInput;
}