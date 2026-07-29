import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to discuss a project or opportunity.",
};

export default function ContactPage() {
  return <Contact />;
}
