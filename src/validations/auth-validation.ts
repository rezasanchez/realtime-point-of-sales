import z from "zod";

export const loginSchemaForm = z.object({
  email: z
    .string()
    .min(1, "Email is require")
    .email("Please enter a valid email"),
  password: z.string().min(1, "Password is require"),
});

export type LoginForm = z.infer<typeof loginSchemaForm>;
