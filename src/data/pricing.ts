export interface Rate {
  landline: number;
  mobile: number;
  sms: number;
  name: string;
}

export const rates: Record<string, Rate> = {
  us: { landline: 0.0015, mobile: 0.0015, sms: 0.0075, name: 'United States' },
  uk: { landline: 0.0020, mobile: 0.0085, sms: 0.0075, name: 'United Kingdom' },
  in: { landline: 0.0018, mobile: 0.0018, sms: 0.0050, name: 'India' },
  de: { landline: 0.0025, mobile: 0.0120, sms: 0.0075, name: 'Germany' },
  br: { landline: 0.0030, mobile: 0.0150, sms: 0.0100, name: 'Brazil' },
};

export const maxRate = Math.max(...Object.values(rates).map(r => r.mobile));