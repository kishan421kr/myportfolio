"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/data/constants";
import * as Icons from "lucide-react";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-ink/98 backdrop-blur-lg lg:hidden"
        >
          <div className="container flex h-16 items-center justify-end">
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-border/60 text-paper"
            >
              <X size={16} />
            </button>
          </div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            className="flex flex-col items-start gap-2 px-8 pt-8"
          >
            {NAV_LINKS.map((link) => (
              <motion.li
                key={link.href}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  show: { opacity: 1, x: 0 },
                }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="font-display text-4xl font-semibold text-paper transition-colors hover:text-signal-bright"
                >
                  {link.label}
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          <div className="absolute bottom-10 left-8 flex gap-4">
            {SOCIAL_LINKS.map((social) => {
              const Icon = Icons[social.icon as keyof typeof Icons] as Icons.LucideIcon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-border/60 text-slate-400 hover:border-signal hover:text-signal-bright"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
