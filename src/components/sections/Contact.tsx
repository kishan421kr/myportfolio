"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO } from "@/data/constants";
import { sendContactEmail } from "@/lib/emailjs";
import { type ContactFormData } from "@/types";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(4, "Subject should be at least 4 characters"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("sending");
    try {
      await sendContactEmail(data);
      setStatus("sent");
      reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-24">
      <div className="container">
        <Reveal>
          <p className="font-mono text-sm text-signal-bright">09 / Contact</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-paper sm:text-5xl">
            Let&apos;s Build Something
          </h2>
          <p className="mt-4 max-w-xl text-slate-400">
            Have a project in mind or just want to say hello? My inbox is open.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal delay={0.1}>
            <div className="space-y-6">
              {[
                { icon: Mail, label: "Email", value: CONTACT_INFO.email },
                { icon: Phone, label: "Phone", value: CONTACT_INFO.phone },
                { icon: MapPin, label: "Location", value: CONTACT_INFO.location },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-signal/10 text-signal-bright">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-1 text-paper">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <Card className="relative overflow-hidden p-8">
              <AnimatePresence>
                {status === "sent" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-ink/95 backdrop-blur-sm"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 12 }}
                    >
                      <CheckCircle2 className="text-emerald-400" size={48} />
                    </motion.div>
                    <p className="font-display text-lg text-paper">Message sent!</p>
                    <p className="text-sm text-slate-400">I&apos;ll get back to you soon.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label className="mb-1.5 block font-mono text-xs text-slate-500">Name</label>
                  <Input placeholder="Your name" {...register("name")} />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>
                <div className="sm:col-span-1">
                  <label className="mb-1.5 block font-mono text-xs text-slate-500">Email</label>
                  <Input type="email" placeholder="you@example.com" {...register("email")} />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block font-mono text-xs text-slate-500">Subject</label>
                  <Input placeholder="Project inquiry" {...register("subject")} />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block font-mono text-xs text-slate-500">Message</label>
                  <Textarea placeholder="Tell me about your project..." {...register("message")} />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
                    <Send size={16} />
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </Button>
                  {status === "error" && (
                    <p className="mt-2 text-xs text-red-400">
                      Something went wrong. Please try again or email me directly.
                    </p>
                  )}
                </div>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
