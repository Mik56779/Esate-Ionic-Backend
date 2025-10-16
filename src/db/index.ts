import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";

//Loads env vars
config({ path: ".env" });

if (!process.env.DATABASE_URL) {
  throw new Error("Database URL not found");
}

//INit neon client
const sql = neon(process.env.DATABASE_URL);

//init Drizzle
export const db = drizzle(sql);
