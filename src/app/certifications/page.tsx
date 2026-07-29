import type { Metadata } from "next";
import { Certifications } from "@/components/sections/Certifications";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Professional certifications and credentials.",
};

export default function CertificationsPage() {
  return <Certifications />;
}
