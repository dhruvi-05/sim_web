/**
 * What the site sells. The server (api/[action].ts) has its own copy of the amount and
 * duration as defaults; `npm run check:config` (part of the build) fails if they disagree.
 * To change the price: edit `amount` here AND DEFAULT_AMOUNT_PAISE in api/[action].ts,
 * or set PRICE_PAISE in Vercel and keep `amount` equal to it.
 */
export const PRICING = {
  name: "All-access pass",
  /** In rupees. */
  amount: 499,
  currency: "INR",
  symbol: "₹",
  /** How long a purchase stays valid. */
  accessDays: 365,
} as const;

export const priceLabel = `${PRICING.symbol}${PRICING.amount}`;
export const accessLabel = PRICING.accessDays === 365 ? "1 year" : `${PRICING.accessDays} days`;
