import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "Services",
  description: "Full stack, frontend, backend, API, database, and optimization services.",
};

export default function ServicesPage() {
  return <Services />;
}
