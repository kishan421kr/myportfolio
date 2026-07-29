import Link from "next/link";
import * as Icons from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS, SITE_CONFIG } from "@/data/constants";

export function Footer() {
  return (
    <footer className="border-t border-ink-border/60 bg-ink-soft/40">
      <div className="container grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Link href="/" className="font-mono text-sm font-semibold text-paper">
            <span className="text-signal-bright">&lt;</span>
            {SITE_CONFIG.name}
            <span className="text-signal-bright">/&gt;</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-slate-400">{SITE_CONFIG.tagline}</p>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">
            Navigate
          </h3>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-signal-bright"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">
            Connect
          </h3>
          <div className="mt-4 flex gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = Icons[social.icon as keyof typeof Icons] as Icons.LucideIcon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-border/60 text-slate-400 transition-colors hover:border-signal hover:text-signal-bright"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-ink-border/60 py-6">
        <p className="container text-center font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
