import type { Metadata } from "next";
import { Skills } from "@/components/sections/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "Frontend, backend, database, and tooling skills.",
};

export default function SkillsPage() {
  return <Skills />;
}
