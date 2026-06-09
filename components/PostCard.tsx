import Link from "next/link";
import { formatDate } from "@/lib/post-types";

interface PostCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
}

export default function PostCard({ slug, title, excerpt, date }: PostCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-naija-border bg-naija-white p-6 transition-shadow hover:shadow-md">
      <time className="text-xs text-naija-muted">{formatDate(date)}</time>
      <h3 className="mt-3 text-lg font-medium text-naija-charcoal">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-naija-muted">{excerpt}</p>
      <Link
        href={`/posts/${slug}`}
        className="mt-5 inline-flex text-sm font-medium text-naija-green transition-colors hover:text-naija-green/80"
      >
        Read →
      </Link>
    </article>
  );
}
