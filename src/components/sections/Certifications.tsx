import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import { Card } from "@/components/ui/card";
import { CERTIFICATIONS } from "@/data/constants";

export function Certifications() {
  return (
    <section className="py-24">
      <div className="container">
        <Reveal>
          <p className="font-mono text-sm text-signal-bright">05 / Certifications</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-paper sm:text-5xl">
            Credentials
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, i) => (
            <Reveal key={cert.id} delay={i * 0.08}>
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card className="group overflow-hidden transition-transform hover:-translate-y-1">
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                      <Award size={13} className="text-amber" /> {cert.date}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-medium text-paper">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>
                    <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-signal-bright">
                      View credential <ExternalLink size={12} />
                    </span>
                  </div>
                </Card>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
