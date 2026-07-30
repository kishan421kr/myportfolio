"use server";

import { db } from "@/lib/db";
import { aboutTable } from "@/db/schema/about";

export async function getAboutData() {
  try {
    const data = await db.select().from(aboutTable);
    return data;
  } catch (error) {
    console.error("[getAboutData] Failed to fetch about data:", error);
    throw error;
  }
}
