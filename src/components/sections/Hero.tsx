"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/effects/MagneticButton";
import { TypingText } from "@/components/effects/TypingText";
import { SITE_CONFIG, CONTACT_INFO, SOCIAL_LINKS } from "@/data/constants";
import * as Icons from "lucide-react";

const TERMINAL_LINES = [
  "whoami",
  "> kishan_vishwakarma — full stack developer",
  "cat mission.txt",
  "> building scalable, high-performance web apps",
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-grid-pattern bg-grid [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />

      <div className="container relative grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-0">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-border/70 bg-white/5 px-4 py-1.5 font-mono text-xs text-slate-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available for new projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl font-semibold leading-[1.05] text-paper sm:text-6xl lg:text-7xl"
          >
            {SITE_CONFIG.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-3 font-mono text-lg text-signal-bright sm:text-xl"
          >
            {SITE_CONFIG.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-lg text-slate-400"
          >
            {SITE_CONFIG.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Button asChild size="lg">
                <a href={CONTACT_INFO.resumeUrl} download>
                  <Download size={16} /> Download Resume
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">
                  Let&apos;s Talk <ArrowRight size={16} />
                </Link>
              </Button>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex items-center gap-4"
          >
            {SOCIAL_LINKS.map((social) => {
              const Icon = Icons[social.icon as keyof typeof Icons] as Icons.LucideIcon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-border/60 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-signal hover:text-signal-bright"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto w-full max-w-sm animate-float"
        >
          <div className="absolute -inset-6 -z-10 rounded-full bg-signal-gradient opacity-20 blur-3xl" />
          <div className="overflow-hidden rounded-2xl border border-ink-border/70 bg-ink-soft shadow-2xl">
            <div className="flex items-center gap-1.5 border-b border-ink-border/70 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-2 font-mono text-[10px] text-slate-500">
                terminal — zsh
              </span>
            </div>
            <div className="relative aspect-[4/5] w-full">
              <Image
                src="https://placehold.co/600x750/10141D/8B7CFF?text=Kishan+Vishwakarma"
                alt="Portrait of Kishan Vishwakarma"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 400px"
                className="object-cover grayscale contrast-125"
              />
              <div className="absolute inset-x-0 bottom-0 bg-ink/90 p-4 backdrop-blur-sm">
                <TypingText
                  lines={TERMINAL_LINES}
                  className="font-mono text-xs leading-relaxed text-emerald-300"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
