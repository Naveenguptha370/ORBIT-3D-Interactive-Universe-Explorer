import { z } from "zod";

const postgresUrlSchema = z
  .string()
  .min(1, "PostgreSQL connection URL is required")
  .refine(
    (url) => url.startsWith("postgresql://") || url.startsWith("postgres://"),
    {
      message:
        "DATABASE_URL must be a PostgreSQL connection string (postgresql:// or postgres://). SQLite is strictly prohibited.",
    }
  );

export const serverEnvSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  DATABASE_URL: postgresUrlSchema,
  TEST_DATABASE_URL: postgresUrlSchema.optional(),
  AUTH_SECRET: z
    .string()
    .min(16, "AUTH_SECRET must be at least 16 characters")
    .optional(),
  NASA_API_KEY: z.string().min(1).default("DEMO_KEY"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

/**
 * Validates server environment variables on demand.
 * Never throws during static build if optional runtime secrets are absent,
 * while strictly enforcing PostgreSQL-only URLs whenever DATABASE_URL is set.
 */
export function validateServerEnv(
  env: Record<string, string | undefined> = process.env
) {
  return serverEnvSchema.safeParse(env);
}

/**
 * Checks whether a URL is a valid PostgreSQL connection string (never SQLite).
 */
export function isValidPostgresUrl(url: string | undefined): boolean {
  if (!url) return false;
  return postgresUrlSchema.safeParse(url).success;
}
