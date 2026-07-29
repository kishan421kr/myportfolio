import * as Icons from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import { Card } from "@/components/ui/card";
import { SERVICES } from "@/data/constants";

export function Services() {
  return (
    <section className="py-24">
      <div className="container">
        <Reveal>
          <p className="font-mono text-sm text-signal-bright">06 / Services</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-paper sm:text-5xl">
            What I Can Build For You
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = Icons[service.icon as keyof typeof Icons] as Icons.LucideIcon;
            return (
              <Reveal key={service.title} delay={i * 0.06}>
                <Card className="h-full p-6 transition-colors hover:border-signal/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-signal/10 text-signal-bright">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-paper">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">{service.description}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-slate-400">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-signal-bright" /> {f}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
