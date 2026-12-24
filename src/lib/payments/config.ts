import "server-only";

export type Provider = "paymob" | "kashier" | "manual";

export const siteUrl = () =>
  (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const paymobEnabled = () =>
  !!(
    process.env.PAYMOB_SECRET_KEY &&
    process.env.PAYMOB_PUBLIC_KEY &&
    process.env.PAYMOB_INTEGRATION_IDS &&
    process.env.PAYMOB_HMAC_SECRET
  );

export const kashierEnabled = () =>
  !!(
    process.env.KASHIER_MERCHANT_ID &&
    process.env.KASHIER_SECRET_KEY &&
    process.env.KASHIER_API_KEY
  );

/** Default payee for manual transfers (wallet and InstaPay on the same number). Override with MANUAL_* in .env.local. */
const DEFAULT_PAYEE = "01031506624";

export const manualEnabled = () => true;

export function enabledProviders(): Provider[] {
  const list: Provider[] = [];
  if (paymobEnabled()) list.push("paymob");
  if (kashierEnabled()) list.push("kashier");
  if (manualEnabled()) list.push("manual");
  return list;
}

export const manualAccounts = () => ({
  instapay: process.env.MANUAL_INSTAPAY_ADDRESS || DEFAULT_PAYEE,
  wallet: process.env.MANUAL_WALLET_NUMBER || DEFAULT_PAYEE,
});

/** WhatsApp number (international format, digits only) that receives transfer screenshots. */
export const whatsappNumber = () => (process.env.WHATSAPP_NUMBER || "201031506624").replace(/\D/g, "");

/** Egyptian mobile numbers: 01 + 0/1/2/5 + 8 digits. */
export const isEgyptianMobile = (value: string) => /^01[0125][0-9]{8}$/.test(value);
