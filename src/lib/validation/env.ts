import { z } from "zod";

const sqliteUrlSchema = z
  .string()
  .min(1, "SQLite connection URL is required")
  .refine((url) => url.startsWith("file:"), {
    message: "DATABASE_URL must be a valid SQLite file: connection string.",
  });

export const serverEnvSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  DATABASE_URL: sqliteUrlSchema,
  TEST_DATABASE_URL: sqliteUrlSchema.optional(),
  AUTH_SECRET: z
    .string()
    .min(16, "AUTH_SECRET must be at least 16 characters")
    .optional(),
  NASA_API_KEY: z.string().min(1).default("DEMO_KEY"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function validateServerEnv(
  env: Record<string, string | undefined> = process.env
) {
  return serverEnvSchema.safeParse(env);
}

/**
 * Checks whether a URL is a valid SQLite connection string (file:...).
 */
export function isValidDatabaseUrl(url: string | undefined): boolean {
  if (!url) return false;
  return sqliteUrlSchema.safeParse(url).success;
}

/**
 * Backward-compatible alias during SQLite migration.
 */
export const isValidPostgresUrl = isValidDatabaseUrl;
