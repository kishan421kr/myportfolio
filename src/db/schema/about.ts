import { pgTable, pgSchema, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

// Reference the existing my_portfolio schema in PostgreSQL
export const myPortfolioSchema = pgSchema("my_portfolio");

// Mirror the existing `about` table inside the my_portfolio schema
export const aboutTable = myPortfolioSchema.table("about", {
  id: serial("id").primaryKey(),

  authId: text("auth_id").notNull().unique(),

  title: text("title").notNull(),
  subtitle: text("subtitle"),

  description: text("description").notNull(),

  yearsOfExperience: integer("years_of_experience").default(0),
  completedProjects: integer("completed_projects").default(0),
  happyClients: integer("happy_clients").default(0),

  resumeFileUrl: text("resume_file_url"),
  resumeFileName: text("resume_file_name"),
  resumeFileSize: integer("resume_file_size"),
  resumeLastUpdated: timestamp("resume_last_updated"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type About = typeof aboutTable.$inferSelect;
