// Currency conversion rates (1 unit in base currency to RWF)
const CONVERSION_RATES: Record<string, number> = {
  'RWF': 1,
  'USD': 1300,  // 1 USD = 1300 RWF
  'EUR': 1400,  // 1 EUR = 1400 RWF
  'GBP': 1600,  // 1 GBP = 1600 RWF
};

export function convertToRWF(price: number, fromCurrency: string = 'RWF'): number {
  const rate = CONVERSION_RATES[fromCurrency] || CONVERSION_RATES['RWF'];
  return Math.round(price * rate);
}

export function formatPrice(price: number, currency: string = 'RWF'): string {
  if (currency === 'RWF') {
    return `Fr ${price.toLocaleString()}`;
  } else {
    return `$${price.toLocaleString()}`;
  }
}
