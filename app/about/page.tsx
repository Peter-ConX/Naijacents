import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Who is behind NaijaCents and what this site is about.",
};

export default function AboutPage() {
  return (
    <section className="px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-narrow">
        <h1 className="text-3xl font-medium text-naija-charcoal">
          Who is behind NaijaCents?
        </h1>
        <p className="mt-6 text-naija-charcoal">
          I started NaijaCents because I kept seeing smart Lagos people get stuck on the
          same questions — how to buy US stocks, what dollar accounts actually do, and
          whether any of this is even for us. This site is me writing the answers I wish
          someone had given me, in the voice I actually think in.
        </p>
        <p className="mt-5 text-naija-muted">
          No finance degree required. No pretending we all have the same budget. Just clear
          gist on global money, from a Nigerian perspective.
        </p>
        <p className="mt-8 border-t border-naija-border pt-8 text-sm text-naija-charcoal">
          This page does not give financial advice. It gives financial gist. The decisions
          are yours.
        </p>
        <Link
          href="/start-here"
          className="mt-8 inline-flex text-sm font-medium text-naija-green transition-colors hover:text-naija-green/80"
        >
          New here? Start here →
        </Link>
      </div>
    </section>
  );
}
