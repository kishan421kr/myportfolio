import { Reveal } from "@/components/effects/Reveal";
import { Card } from "@/components/ui/card";
import { EDUCATION, ACHIEVEMENTS, SITE_CONFIG } from "@/data/constants";
import { GraduationCap, Trophy } from "lucide-react";
import { getAboutData } from "@/actions/about";

export async function About() {
  const aboutData = await getAboutData();
  // console.log("[About Page] Data from my_portfolio.about:", aboutData[0]);
  return (
    <section className="py-24">
      <div className="container">
        <Reveal>
          <p className="font-mono text-sm text-signal-bright">01 / About</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-paper sm:text-5xl">
            My Story
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <div className="space-y-4 text-lg leading-relaxed text-slate-400">
              {aboutData[0].description ? (
                aboutData[0].description
                  .split(".")
                  .filter((paragraph) => paragraph.trim())
                  .map((paragraph, index) => (
                    <p key={index}>{paragraph.trim()}.</p>
                  ))
              ) : (
                <>
                  <p>
                    I&apos;m {SITE_CONFIG.name}, a {SITE_CONFIG.title.toLowerCase()} who
                    enjoys turning ambiguous product ideas into fast, reliable software. My
                    path started with curiosity about how websites actually worked under the
                    hood — that curiosity turned into a career building production systems
                    end to end.
                  </p>

                  <p>
                    Today I split my time between shipping features for a growing SaaS
                    product, mentoring junior developers, and building side projects that
                    push me to learn new corners of the stack. I care most about developer
                    experience, performance budgets, and code that&apos;s still easy to read
                    a year later.
                  </p>

                  <p>
                    My goal over the next few years is to grow into a technical lead role
                    where I can shape architecture decisions while still writing code every
                    day — and eventually mentor a team of engineers building products people
                    rely on daily.
                  </p>
                </>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <Card className="p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500">
                <GraduationCap size={14} className="text-signal-bright" /> Education
              </div>
              <div className="mt-4 space-y-6">
                {EDUCATION.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-display text-lg font-medium text-paper">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 font-mono text-sm text-signal-bright">
                      {edu.institution} · {edu.duration}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">{edu.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500">
                <Trophy size={14} className="text-amber" /> Achievements
              </div>
              <ul className="mt-4 space-y-4">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a.title} className="border-l-2 border-ink-border pl-4">
                    <p className="font-medium text-paper">
                      {a.title} <span className="font-mono text-xs text-slate-500">— {a.year}</span>
                    </p>
                    <p className="mt-1 text-sm text-slate-400">{a.description}</p>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
