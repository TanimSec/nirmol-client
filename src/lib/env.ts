import "server-only";
import { z } from "zod";

const result = z
  .object({
    MONGODB_URI: z.string().min(1),
    DB_NAME: z.string().min(1),
    BETTER_AUTH_SECRET: z.string().min(32),
    BETTER_AUTH_URL: z.url().refine((value) => !value.endsWith("/"), "must not end with a slash"),
    JWT_AUDIENCE: z.string().min(1),
    GOOGLE_CLIENT_ID: z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),
  })
  .safeParse(process.env);

if (!result.success) {
  const problems = result.error.issues.map((issue) => `  ${issue.path.join(".")}: ${issue.message}`);
  throw new Error(`Invalid environment variables:\n${problems.join("\n")}`);
}

export const env = result.data;
