import type { Metadata } from "next";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What clients and colleagues say about working with me.",
};

export default function TestimonialsPage() {
  return <Testimonials />;
}
