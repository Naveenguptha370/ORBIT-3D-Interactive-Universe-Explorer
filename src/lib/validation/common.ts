import { z } from "zod";

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(
    /^[a-z0-9-]+$/,
    "Slug must contain lowercase letters, numbers, or hyphens"
  );

export const searchQuerySchema = z.object({
  q: z.string().trim().min(1, "Search query cannot be empty").max(120),
  type: z
    .enum(["all", "planet", "celestial_object", "asteroid", "image"])
    .default("all"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export type PaginationParams = z.infer<typeof paginationSchema>;
export type SearchQueryParams = z.infer<typeof searchQuerySchema>;
