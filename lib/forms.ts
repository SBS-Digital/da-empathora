// Form ids and their rules. Shared by the forms (client) and /api/submit (server).
// Keep in step with the check constraint in supabase/migrations.

export const formIds = [
  "contact",
  "event_signup",
  "subscribe",
  "attend",
  "volunteer",
  "partner",
  "give_interest",
] as const;

export type FormId = (typeof formIds)[number];

export const formLabels: Record<FormId, string> = {
  contact: "Contact",
  event_signup: "Event signup",
  subscribe: "Newsletter",
  attend: "Attend an event",
  volunteer: "Volunteer",
  partner: "Partner",
  give_interest: "Giving interest",
};

/** Fields each form must send. Email is always checked for shape. */
export const requiredFields: Record<FormId, ("name" | "email" | "message")[]> = {
  contact: ["name", "email", "message"],
  event_signup: ["name", "email"],
  subscribe: ["email"],
  attend: ["name", "email"],
  volunteer: ["name", "email"],
  partner: ["name", "email"],
  give_interest: ["name", "email"],
};

export const limits = { name: 120, email: 254, reason: 60, message: 5000 };

export function isFormId(v: unknown): v is FormId {
  return typeof v === "string" && (formIds as readonly string[]).includes(v);
}
