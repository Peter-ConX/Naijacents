"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatDate, type PostSummary } from "@/lib/post-types";

interface PostListProps {
  posts: PostSummary[];
}

export default function PostList({ posts }: PostListProps) {
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return posts;
    return posts.filter((post) => post.title.toLowerCase().includes(normalized));
  }, [posts, query]);

  return (
    <div>
      <div className="mb-10">
        <label htmlFor="post-search" className="sr-only">
          Search posts
        </label>
        <input
          id="post-search"
          type="search"
          placeholder="Search by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg border border-naija-border bg-naija-white px-4 py-3 text-sm text-naija-charcoal placeholder:text-naija-muted focus:border-naija-green focus:outline-none focus:ring-1 focus:ring-naija-green"
        />
      </div>

      <ul className="divide-y divide-naija-border">
        {filteredPosts.map((post) => (
          <li key={post.slug} className="py-8 first:pt-0 last:pb-0">
            <article>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-naija-muted">
                <time>{formatDate(post.date)}</time>
                <span>{post.readingTime}</span>
              </div>
              <h2 className="mt-2 text-xl font-medium text-naija-charcoal">
                <Link
                  href={`/posts/${post.slug}`}
                  className="transition-colors hover:text-naija-green"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-naija-muted">{post.excerpt}</p>
              <Link
                href={`/posts/${post.slug}`}
                className="mt-4 inline-flex text-sm font-medium text-naija-green transition-colors hover:text-naija-green/80"
              >
                Read →
              </Link>
            </article>
          </li>
        ))}
      </ul>

      {filteredPosts.length === 0 && (
        <p className="py-8 text-sm text-naija-muted">No posts match your search.</p>
      )}
    </div>
  );
}
