


export const formatCurrency = (
  value?: number,
  currency = "USD",
  locale = "us-US",
) => {
  if (value == null) return "";

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(value);
};
