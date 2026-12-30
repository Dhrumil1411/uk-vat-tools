/** UK VAT rates (percent). */
export const VAT_RATES = { standard: 20, reduced: 5, zero: 0 };

function check(amount, rate) {
  if (!Number.isFinite(amount) || amount < 0) throw new TypeError("amount must be a non-negative number");
  if (!Number.isFinite(rate) || rate < 0) throw new TypeError("rate must be a non-negative number");
}
const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Price including VAT, from a net (ex-VAT) price. */
export function addVat(net, rate = VAT_RATES.standard) {
  check(net, rate);
  return round2(net * (1 + rate / 100));
}

/** Net (ex-VAT) price, from a gross (inc-VAT) price. */
export function removeVat(gross, rate = VAT_RATES.standard) {
  check(gross, rate);
  return round2(gross / (1 + rate / 100));
}

/** The VAT portion of a gross (inc-VAT) price. */
export function vatAmount(gross, rate = VAT_RATES.standard) {
  check(gross, rate);
  return round2(gross - gross / (1 + rate / 100));
}

/**
 * UK VAT return filing/payment deadline: 1 calendar month + 7 days
 * after the period end date. Returns a Date (UTC midnight).
 * e.g. period ending 30 Sep -> due 6 Nov; ending 31 Dec -> due 7 Feb.
 */
export function vatDeadline(periodEnd) {
  const d = periodEnd instanceof Date ? periodEnd : new Date(periodEnd);
  if (Number.isNaN(d.getTime())) throw new TypeError("periodEnd must be a valid date");
  const due = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate() + 7));
  return due;
}
