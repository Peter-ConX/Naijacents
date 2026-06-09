import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start Here",
  description: "Curated beginner resources for Nigerians starting their investing journey.",
};

const sections = [
  {
    title: "Open your first dollar account",
    items: [
      {
        label: "Bamboo",
        href: "https://investbamboo.com",
        description: "Buy US stocks and ETFs from Nigeria.",
      },
      {
        label: "Trove",
        href: "https://troveapp.co",
        description: "Trade US, Nigerian, and other global stocks.",
      },
    ],
  },
  {
    title: "Understand what you are buying",
    items: [
      {
        label: "What is an ETF? (coming soon)",
        href: "/posts",
        description: "Placeholder — link to a future NaijaCents article.",
      },
      {
        label: "Stocks vs index funds (coming soon)",
        href: "/posts",
        description: "Placeholder — link to a future NaijaCents article.",
      },
    ],
  },
  {
    title: "Follow the right people",
    items: [
      {
        label: "@naijacents",
        href: "https://instagram.com/naijacents",
        description: "Our Instagram — carousels and quick breakdowns.",
      },
      {
        label: "@placeholder_finance",
        href: "https://instagram.com",
        description: "Placeholder IG handle — swap for a real account later.",
      },
    ],
  },
];

export default function StartHerePage() {
  return (
    <section className="px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-narrow">
        <h1 className="text-3xl font-medium text-naija-charcoal">Start here</h1>
        <p className="mt-3 text-sm text-naija-muted">
          A curated list for beginners. No overwhelm — just the first moves that matter.
        </p>

        <div className="mt-12 space-y-12">
          {sections.map((section, sectionIndex) => (
            <div key={section.title}>
              <h2 className="text-xl font-medium text-naija-charcoal">{section.title}</h2>
              <ol className="mt-6 space-y-6">
                {section.items.map((item, itemIndex) => (
                  <li key={item.label} className="flex gap-4">
                    <span className="shrink-0 text-lg font-medium text-naija-green">
                      {sectionIndex * 10 + itemIndex + 1}.
                    </span>
                    <div>
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          item.href.startsWith("http") ? "noopener noreferrer" : undefined
                        }
                        className="font-medium text-naija-charcoal transition-colors hover:text-naija-green"
                      >
                        {item.label}
                      </a>
                      <p className="mt-1 text-sm text-naija-muted">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
