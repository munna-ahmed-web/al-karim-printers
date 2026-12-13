import { z } from "zod";

// Messages are translation keys (namespace "auth"); the form translates them.
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { error: "validation.emailRequired" })
    .pipe(z.email({ error: "validation.emailInvalid" })),
  password: z.string().min(1, { error: "validation.passwordRequired" }),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z.object({});
