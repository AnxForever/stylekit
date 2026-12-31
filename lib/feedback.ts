import { z } from "zod";

export const feedbackSchema = z.object({
  message: z.string().trim().min(1).max(5000),
  email: z.string().trim().pipe(z.email().or(z.literal(""))).optional(),
  // Supporters can also leave a WeChat handle instead of an email.
  contact: z.string().trim().max(200).optional(),
  website: z.string().optional(),
  topic: z.enum(["feedback", "supporter"]).optional(),
});

export function feedbackValidationCode(error: z.ZodError) {
  const issue = error.issues[0];
  switch (issue?.path[0]) {
    case "message":
      return issue.code === "too_big" ? "MESSAGE_TOO_LONG" : "MESSAGE_REQUIRED";
    case "email":
      return "INVALID_EMAIL";
    case "contact":
      return "CONTACT_TOO_LONG";
    default:
      return "INVALID_FEEDBACK";
  }
}
