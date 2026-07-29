import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/effects/Reveal";
import { BLOG_POSTS } from "@/data/constants";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);
  if (!post) notFound();

  return (
    <article className="py-24">
      <div className="container max-w-3xl">
        <Reveal>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-sm text-slate-400 hover:text-signal-bright"
          >
            <ArrowLeft size={14} /> Back to blog
          </Link>

          <div className="mt-6 flex items-center gap-2">
            <Badge>{post.category}</Badge>
            <span className="font-mono text-xs text-slate-500">
              {formatDate(post.date)} · {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-semibold text-paper sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-slate-400">{post.excerpt}</p>

          <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl border border-ink-border/70">
            <Image src={post.image} alt={post.title} fill className="object-cover" />
          </div>

          <div className="prose prose-invert mt-10 max-w-none text-slate-400">
            <p>
              This is a placeholder article body. Replace this section with your real
              long-form content — code samples, diagrams, and detailed explanations belong
              here. Structure it with headings, lists, and callouts as needed once you
              connect this page to a CMS or MDX source.
            </p>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
