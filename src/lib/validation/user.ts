import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
  email: z.string().trim().email("Valid email is required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

export const preferencesSchema = z.object({
  theme: z.enum(["deep-space", "nebula-violet", "solar-amber"]).optional(),
  reducedMotion: z.boolean().optional(),
  lowPerformance: z.boolean().optional(),
  soundEnabled: z.boolean().optional(),
  highContrast: z.boolean().optional(),
  showPlanetLabels: z.boolean().optional(),
  defaultSimSpeed: z.number().min(0.1).max(5).optional(),
});

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(2).max(60),
});

export const historyEntrySchema = z.object({
  targetType: z.enum([
    "planet",
    "celestial_object",
    "earth",
    "asteroid",
    "discovery",
  ]),
  targetSlug: z.string().min(1).max(120),
  targetName: z.string().min(1).max(200),
});
