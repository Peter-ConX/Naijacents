export interface TickerItem {
  label: string;
  value: string;
  /** Set true for values that should be replaced with a live API later */
  isPlaceholder?: boolean;
}

export function getTickerItems(): TickerItem[] {
  return [
    { label: "USD/NGN", value: "₦1,400" },
    { label: "NVDA", value: "$208" },
    { label: "SPCX", value: "$135" },
    // PLACEHOLDER — replace with live BTC price API
    { label: "BTC", value: "—", isPlaceholder: true },
    // PLACEHOLDER — replace with live S&P 500 index API
    { label: "S&P 500", value: "—", isPlaceholder: true },
  ];
}
