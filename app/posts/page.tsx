import type { Metadata } from "next";
import PostList from "@/components/PostList";
import { toPostSummary } from "@/lib/post-types";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Posts",
  description: "All NaijaCents articles on global investing, dollar assets, and financial literacy.",
};

export default function PostsPage() {
  const posts = getAllPosts().map(toPostSummary);

  return (
    <section className="px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-medium text-naija-charcoal">All gist</h1>
        <p className="mt-3 text-sm text-naija-muted">
          Global stocks, dollar investing, and money moves — explained plainly.
        </p>
        <div className="mt-10">
          <PostList posts={posts} />
        </div>
      </div>
    </section>
  );
}
