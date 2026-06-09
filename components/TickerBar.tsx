import { getTickerItems } from "@/lib/ticker";

export default function TickerBar() {
  const items = getTickerItems();
  const tickerContent = items.map((item) => (
    <span key={item.label} className="mx-6 inline-flex shrink-0 items-center gap-2">
      <span className="text-naija-page/70">{item.label}:</span>
      <span>{item.value}</span>
    </span>
  ));

  return (
    <div className="overflow-hidden bg-naija-charcoal py-2.5 text-xs text-naija-page">
      <div className="flex w-max animate-ticker">
        <div className="flex">{tickerContent}</div>
        <div className="flex" aria-hidden="true">
          {tickerContent}
        </div>
      </div>
    </div>
  );
}
