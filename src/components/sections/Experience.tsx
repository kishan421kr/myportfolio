import { Reveal } from "@/components/effects/Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EXPERIENCE } from "@/data/constants";
import { Briefcase } from "lucide-react";

export function Experience() {
  return (
    <section className="py-24">
      <div className="container">
        <Reveal>
          <p className="font-mono text-sm text-signal-bright">04 / Experience</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-paper sm:text-5xl">
            Where I&apos;ve Worked
          </h2>
        </Reveal>

        <div className="relative mt-14 space-y-10 border-l border-ink-border/70 pl-8">
          {EXPERIENCE.map((exp, i) => (
            <Reveal key={exp.id} delay={i * 0.08}>
              <div className="relative">
                <span className="absolute -left-[38px] flex h-6 w-6 items-center justify-center rounded-full border border-signal/60 bg-ink text-signal-bright">
                  <Briefcase size={12} />
                </span>
                <Card className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-paper">
                      {exp.position}
                    </h3>
                    <span className="font-mono text-xs text-slate-500">{exp.duration}</span>
                  </div>
                  <p className="mt-1 font-mono text-sm text-signal-bright">
                    {exp.company} · {exp.location}
                  </p>
                  <ul className="mt-4 list-inside list-disc space-y-1.5 text-sm text-slate-400">
                    {exp.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.technologies.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                </Card>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
