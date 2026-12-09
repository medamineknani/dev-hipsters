import { z } from "zod";

const phoneRegex = /^[+()\s\d.-]{7,24}$/;

/** FormData.get() yields null for missing fields — normalise to "". */
const text = () =>
  z.preprocess((v) => (v === null || v === undefined ? "" : String(v)), z.string().trim());

export const contactSchema = z.object({
  name: text().pipe(
    z
      .string()
      .min(2, "Veuillez indiquer votre nom (2 caractères minimum).")
      .max(80, "Le nom ne peut pas dépasser 80 caractères."),
  ),
  company: text().pipe(
    z.string().max(120, "Le nom de la société ne peut pas dépasser 120 caractères."),
  ),
  email: text().pipe(
    z
      .string()
      .min(1, "Veuillez indiquer votre adresse email.")
      .max(160, "L'adresse email est trop longue.")
      .email("Cette adresse email ne semble pas valide."),
  ),
  phone: text().pipe(
    z
      .string()
      .min(1, "Veuillez indiquer un numéro de téléphone.")
      .regex(phoneRegex, "Ce numéro de téléphone ne semble pas valide."),
  ),
  service: text().pipe(z.string().min(1, "Veuillez sélectionner un service.")),
  budget: text(),
  message: text().pipe(
    z
      .string()
      .min(20, "Décrivez votre projet en au moins 20 caractères.")
      .max(4000, "La description ne peut pas dépasser 4000 caractères."),
  ),
  consent: z.preprocess(
    (v) => v === "on" || v === "true" || v === true,
    z.boolean().refine(Boolean, {
      message: "Veuillez accepter la politique de confidentialité.",
    }),
  ),
  // Anti-spam honeypot: must stay empty
  website: text(),
  // Client-side timing guard, in milliseconds
  elapsedMs: z.preprocess(
    (v) => (v === null || v === undefined || v === "" ? undefined : Number(v)),
    z.number().finite().optional(),
  ),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactField = keyof Omit<ContactInput, "consent" | "website" | "elapsedMs">;

export type ContactResult =
  | { ok: true; message: string }
  | {
      ok: false;
      message: string;
      fieldErrors?: Partial<Record<ContactField | "consent", string>>;
    };
