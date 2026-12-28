/**
 * Re-exports unified rates — single source of truth for all market rates.
 * All pricing data now comes from src/data/rates-unified.ts
 */
export { rates, maxRate, getRate, needsHumanInput, volumeTiers, whatsappRates, type Rate } from './rates-unified';