import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-naija-white px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-medium leading-tight text-naija-charcoal md:text-4xl lg:text-5xl">
          Explaining money moves for the Lagos generation.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-naija-muted md:text-lg">
          Global stocks. Dollar investing. Financial gist. In plain English.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/posts"
            className="inline-flex min-w-[160px] items-center justify-center rounded-lg bg-naija-green px-6 py-3 text-sm font-medium text-naija-white transition-colors hover:bg-naija-green/90"
          >
            Read the latest
          </Link>
          <Link
            href="/start-here"
            className="inline-flex min-w-[160px] items-center justify-center rounded-lg border border-naija-green px-6 py-3 text-sm font-medium text-naija-green transition-colors hover:bg-naija-green/5"
          >
            Start here
          </Link>
        </div>
      </div>
    </section>
  );
}
