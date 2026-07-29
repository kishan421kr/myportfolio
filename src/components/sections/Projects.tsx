"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/data/constants";

export function Projects() {
  const allTech = useMemo(() => {
    const set = new Set<string>();
    PROJECTS.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);

  const [filter, setFilter] = useState("All");

  const filtered = useMemo(
    () =>
      filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tech.includes(filter)),
    [filter]
  );

  return (
    <section className="py-24">
      <div className="container">
        <Reveal>
          <p className="font-mono text-sm text-signal-bright">03 / Projects</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-paper sm:text-5xl">
            Selected Work
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2">
            {allTech.map((tech) => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                  filter === tech
                    ? "border-signal bg-signal/10 text-signal-bright"
                    : "border-ink-border text-slate-400 hover:border-signal/50 hover:text-paper"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Card className="group overflow-hidden">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-paper">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">{project.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>

                    <details className="group/details mt-4">
                      <summary className="cursor-pointer font-mono text-xs text-signal-bright">
                        Features, challenges & learnings
                      </summary>
                      <div className="mt-3 space-y-3 text-sm text-slate-400">
                        <ul className="list-inside list-disc space-y-1">
                          {project.features.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                        <p>
                          <span className="font-medium text-paper">Challenge: </span>
                          {project.challenges}
                        </p>
                        <p>
                          <span className="font-medium text-paper">Learning: </span>
                          {project.learnings}
                        </p>
                      </div>
                    </details>

                    <div className="mt-6 flex gap-3">
                      <Button asChild size="sm" variant="outline">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github size={14} /> Code
                        </a>
                      </Button>
                      <Button asChild size="sm">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
