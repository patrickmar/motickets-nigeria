// Single source of truth for order pricing (booking fee and VAT).
// Free tickets never carry a booking fee or VAT.

export const DEFAULT_VAT_PERCENT = 7.5;

// VAT rate in percent. Set REACT_APP_TAXPERCENT in the build environment to
// override it (use 0 to switch VAT off). Falls back to Nigeria's 7.5%.
export const getTaxPercent = (): number => {
  const raw = process.env.REACT_APP_TAXPERCENT;
  if (raw === undefined || raw.trim() === "") return DEFAULT_VAT_PERCENT;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : DEFAULT_VAT_PERCENT;
};

export const isFreeTicket = (ticket: any): boolean =>
  !(Number(ticket?.price) > 0);

const round2 = (n: number): number => Math.round(n * 100) / 100;

export const computeOrder = (tickets: any[]) => {
  const paid = (tickets || []).filter((t) => !isFreeTicket(t));
  const subTotal = round2(
    paid.reduce((sum, t) => sum + Number(t.price) * Number(t.qty || 0), 0)
  );
  const totalbookingFee = round2(
    paid.reduce((sum, t) => sum + Number(t.booking_fee || 0), 0)
  );
  const taxPercent = getTaxPercent();
  const vat = subTotal > 0 ? round2((taxPercent / 100) * subTotal) : 0;
  const totalAmount = round2(subTotal + totalbookingFee + vat);
  return { subTotal, totalbookingFee, vat, totalAmount, taxPercent };
};
