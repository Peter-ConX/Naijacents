import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Post } from "./post-types";

const postsDirectory = path.join(process.cwd(), "content/posts");

function parsePost(filename: string): Post {
  const fullPath = path.join(postsDirectory, filename);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug: (data.slug as string) || filename.replace(/\.mdx$/, ""),
    title: data.title as string,
    date: data.date as string,
    excerpt: data.excerpt as string,
    tags: (data.tags as string[]) || [],
    readingTime: readingTime(content).text,
    content,
  };
}

export function getAllPosts(): Post[] {
  const filenames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith(".mdx"));

  return filenames
    .map(parsePost)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getLatestPosts(count: number): Post[] {
  return getAllPosts().slice(0, count);
}

export function getRelatedPosts(currentSlug: string, tags: string[], count = 2): Post[] {
  const allPosts = getAllPosts().filter((post) => post.slug !== currentSlug);

  const byTag = allPosts.filter((post) =>
    post.tags.some((tag) => tags.includes(tag))
  );

  if (byTag.length >= count) {
    return byTag.slice(0, count);
  }

  const remaining = allPosts.filter((post) => !byTag.includes(post));
  return [...byTag, ...remaining].slice(0, count);
}

export function getAllSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}
