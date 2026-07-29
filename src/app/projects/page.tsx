import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected full stack projects with tech stack, features, and live demos.",
};

export default function ProjectsPage() {
  return <Projects />;
}
