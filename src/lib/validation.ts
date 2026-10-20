/**
 * zod schemas shared by client forms and server actions. Error messages are
 * translation keys under the "validation" namespace so they render bilingually.
 */
import { z } from "zod";
import { OMAN_PHONE_REGEX } from "./constants";

/** Accepts "9123 4567", "+968 9123-4567", "96891234567" and normalises to "+96891234567". */
export function normaliseOmanPhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  if (/^\d{8}$/.test(digits)) return `+968${digits}`;
  if (/^968\d{8}$/.test(digits)) return `+${digits}`;
  if (/^00968\d{8}$/.test(digits)) return `+${digits.slice(2)}`;
  return digits;
}

export const emailSchema = z.string().trim().toLowerCase().min(1, "required").email("emailInvalid").max(120, "tooLong");

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "required")
  .transform(normaliseOmanPhone)
  .refine((v) => OMAN_PHONE_REGEX.test(v), "phoneInvalid");

export const passwordSchema = z
  .string()
  .min(8, "passwordMin")
  .max(72, "passwordMax")
  .refine((v) => /[a-z]/.test(v) && /[A-Z]/.test(v), "passwordCase")
  .refine((v) => /\d/.test(v), "passwordDigit")
  .refine((v) => /[^A-Za-z0-9]/.test(v), "passwordSymbol");

export const nameSchema = z.string().trim().min(2, "nameMin").max(80, "tooLong");

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "required").max(72, "passwordMax"),
});

export const registerSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    phone: phoneSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "required"),
    terms: z.literal("on", { errorMap: () => ({ message: "termsRequired" }) }),
  })
  .refine((d) => d.password === d.confirmPassword, { path: ["confirmPassword"], message: "passwordMismatch" });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "required"),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "required"),
  })
  .refine((d) => d.newPassword === d.confirmPassword, { path: ["confirmPassword"], message: "passwordMismatch" })
  .refine((d) => d.newPassword !== d.currentPassword, { path: ["newPassword"], message: "passwordSame" });

export const forgotPasswordSchema = z.object({ email: emailSchema });

export const resetPasswordSchema = z
  .object({
    token: z.string().regex(/^[a-f0-9]{64}$/, "tokenInvalid"),
    password: passwordSchema,
    confirmPassword: z.string().min(1, "required"),
  })
  .refine((d) => d.password === d.confirmPassword, { path: ["confirmPassword"], message: "passwordMismatch" });

export type FieldErrors = Record<string, string>;

/** Flatten zod issues to { field: firstMessageKey }. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Standard result shape returned by form server actions. */
export type ActionState = {
  ok?: boolean;
  /** translation key for a form-level message */
  message?: string;
  errors?: FieldErrors;
  /** extra data, e.g. a demo reset link */
  data?: Record<string, string>;
};
