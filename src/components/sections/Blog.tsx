import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BLOG_POSTS } from "@/data/constants";
import { formatDate } from "@/lib/utils";

export function Blog() {
  return (
    <section className="py-24">
      <div className="container">
        <Reveal>
          <p className="font-mono text-sm text-signal-bright">08 / Writing</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-paper sm:text-5xl">
            From the Blog
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.id} delay={i * 0.08}>
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <Card className="flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2">
                      <Badge>{post.category}</Badge>
                      <span className="font-mono text-xs text-slate-500">{post.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-paper transition-colors group-hover:text-signal-bright">
                      {post.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-slate-400">{post.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between font-mono text-xs text-slate-500">
                      {formatDate(post.date)}
                      <ArrowUpRight size={14} className="text-signal-bright" />
                    </div>
                  </div>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
