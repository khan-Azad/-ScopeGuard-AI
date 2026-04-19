export const PADDLE_PLANS = {
  pro_monthly: process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_MONTHLY ?? "pri_XXXXXXXXX",
  pro_annual: process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_ANNUAL ?? "pri_XXXXXXXXX",
  agency_monthly:
    process.env.NEXT_PUBLIC_PADDLE_PRICE_AGENCY_MONTHLY ?? "pri_XXXXXXXXX",
  agency_annual:
    process.env.NEXT_PUBLIC_PADDLE_PRICE_AGENCY_ANNUAL ?? "pri_XXXXXXXXX",
} as const;

export type BillingInterval = "monthly" | "annual";

export function getCheckoutPriceId(
  plan: "pro" | "agency",
  interval: BillingInterval
): string {
  if (plan === "pro") {
    return interval === "annual" ? PADDLE_PLANS.pro_annual : PADDLE_PLANS.pro_monthly;
  }
  return interval === "annual"
    ? PADDLE_PLANS.agency_annual
    : PADDLE_PLANS.agency_monthly;
}

declare global {
  interface Window {
    Paddle?: {
      Initialize: (opts: { token: string; environment?: string }) => void;
      Checkout: {
        open: (opts: {
          items: Array<{ priceId: string; quantity: number }>;
          customer?: { email?: string };
          customData?: Record<string, string>;
          settings?: { successUrl?: string };
        }) => void;
      };
    };
  }
}
