import Hero from "@/components/Hero";
import TickerBar from "@/components/TickerBar";
import PostCard from "@/components/PostCard";
import StatBox from "@/components/StatBox";
import { getLatestPosts } from "@/lib/posts";

export default function HomePage() {
  const latestPosts = getLatestPosts(3);

  return (
    <>
      <Hero />
      <TickerBar />

      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-medium text-naija-charcoal">Latest gist</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <PostCard
                key={post.slug}
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                date={post.date}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-naija-white px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-2xl font-medium text-naija-charcoal">What is NaijaCents?</h2>
            <p className="mt-5 text-naija-charcoal">
              NaijaCents exists because nobody was explaining global money moves in a way
              that actually made sense to us. No jargon. No gatekeeping. Just the gist — so
              you can move.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <StatBox value="3x" label="Posts per week" />
            <StatBox value="₦0" label="Cost to read" />
            <StatBox value="1 rule" label="Only invest what you can leave for 5 years" />
          </div>
        </div>
      </section>

      <section className="bg-naija-green px-5 py-16 text-center text-naija-white md:px-8 md:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-medium">We post on Instagram too.</h2>
          <p className="mt-4 text-sm text-naija-white/90 md:text-base">
            Carousels, breakdowns, and quick money gist — three times a week.
          </p>
          <a
            href="https://instagram.com/naijacents"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-lg bg-naija-white px-6 py-3 text-sm font-medium text-naija-green transition-colors hover:bg-naija-page"
          >
            Follow @naijacents
          </a>
        </div>
      </section>
    </>
  );
}
