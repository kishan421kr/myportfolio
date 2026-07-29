import type { Metadata } from "next";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience timeline and certifications.",
};

export default function ExperiencePage() {
  return (
    <>
      <Experience />
      <Certifications />
    </>
  );
}
