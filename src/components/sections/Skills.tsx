"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import { Card } from "@/components/ui/card";
import { SKILL_CATEGORIES } from "@/data/constants";

export function Skills() {
  return (
    <section className="py-24">
      <div className="container">
        <Reveal>
          <p className="font-mono text-sm text-signal-bright">02 / Skills</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-paper sm:text-5xl">
            Tools of the Trade
          </h2>
          <p className="mt-4 max-w-xl text-slate-400">
            A snapshot of the technologies I reach for most, grouped by where they sit in the
            stack.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {SKILL_CATEGORIES.map((cat, catIndex) => (
            <Reveal key={cat.category} delay={catIndex * 0.08}>
              <Card className="p-6">
                <h3 className="font-mono text-sm uppercase tracking-widest text-slate-500">
                  {cat.category}
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {cat.skills.map((skill, i) => {
                    const Icon = Icons[skill.icon as keyof typeof Icons] as Icons.LucideIcon;
                    return (
                      <div
                        key={skill.name}
                        className="group relative overflow-hidden rounded-xl border border-ink-border/60 bg-ink/40 p-4 transition-colors hover:border-signal/50"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Icon size={16} className="text-signal-bright" />
                            <span className="text-sm font-medium text-paper">{skill.name}</span>
                          </div>
                          <span className="font-mono text-xs text-slate-500">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-ink-border">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-signal to-signal-bright"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
