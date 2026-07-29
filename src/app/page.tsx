import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Testimonials } from "@/components/sections/Testimonials";
import { Marquee } from "@/components/effects/Marquee";
import { SKILL_CATEGORIES } from "@/data/constants";

export default function HomePage() {
  const marqueeItems = SKILL_CATEGORIES.flatMap((c) => c.skills.map((s) => s.name));

  return (
    <>
      <Hero />
      <Marquee items={marqueeItems.map((name) => <span key={name}>{name}</span>)} />
      <Skills />
      <Projects />
      <Testimonials />
    </>
  );
}
