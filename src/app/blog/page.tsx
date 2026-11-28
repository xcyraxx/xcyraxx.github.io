import type { Metadata } from "next";
import { BlogClient } from "@/components/blog/blog-client";
import { PageIntro } from "@/components/page-intro";
import { getAllPosts } from "@/lib/blog";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical writeups and working notes on application security, wireless detection, and offensive tooling.",
  openGraph: {
    title: "Blog · XCYRAXX",
    description:
      "Technical writeups and working notes on application security, wireless detection, and offensive tooling.",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageIntro
        label="WRITING"
        title="Writeups and working notes."
        lede="Technical notes on application security, wireless anomaly detection, and offensive tooling. Unfinished items are marked as drafts."
      />
      <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <BlogClient posts={posts} />
      </section>
      <p className="sr-only">
        Blog page for {site.fullName}. Current post count: {posts.length}.
      </p>
    </>
  );
}
