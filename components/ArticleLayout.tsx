import { MDXRemote } from "next-mdx-remote/rsc";
import { formatDate, type Post, type PostSummary } from "@/lib/post-types";
import PostCard from "./PostCard";

interface ArticleLayoutProps {
  post: Post;
  relatedPosts: PostSummary[];
}

export default function ArticleLayout({ post, relatedPosts }: ArticleLayoutProps) {
  return (
    <article>
      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-naija-muted">
          <time>{formatDate(post.date)}</time>
          <span>{post.readingTime}</span>
        </div>
        <h1 className="mt-4 text-3xl font-medium leading-tight text-naija-charcoal md:text-4xl">
          {post.title}
        </h1>
      </header>

      <div className="prose-naija">
        <MDXRemote source={post.content} />
      </div>

      <section className="mt-16 rounded-xl bg-naija-green px-6 py-10 text-center text-naija-white">
        <h2 className="text-xl font-medium">Grab the gist?</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-naija-white/90">
          Follow @naijacents on Instagram for more breakdowns like this.
        </p>
        <a
          href="https://instagram.com/naijacents"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-lg bg-naija-white px-6 py-3 text-sm font-medium text-naija-green transition-colors hover:bg-naija-page"
        >
          Follow on Instagram
        </a>
      </section>

      {relatedPosts.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-medium text-naija-charcoal">Related gist</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {relatedPosts.map((related) => (
              <PostCard
                key={related.slug}
                slug={related.slug}
                title={related.title}
                excerpt={related.excerpt}
                date={related.date}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
