import type { Metadata } from "next";
import { Blog } from "@/components/sections/Blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on Next.js, frontend engineering, and databases.",
};

export default function BlogPage() {
  return <Blog />;
}
