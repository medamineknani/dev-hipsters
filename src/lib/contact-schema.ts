import { z } from "zod";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import { dictionaries } from "@/content/dictionaries";

const phoneRegex = /^[+()\s\d.-]{7,24}$/;

/** FormData.get() yields null for missing fields — normalise to "". */
const text = () =>
  z.preprocess((v) => (v === null || v === undefined ? "" : String(v)), z.string().trim());

const messages = {
  fr: {
    nameMin: "Veuillez indiquer votre nom (2 caractères minimum).",
    nameMax: "Le nom ne peut pas dépasser 80 caractères.",
    companyMax: "Le nom de la société ne peut pas dépasser 120 caractères.",
    emailRequired: "Veuillez indiquer votre adresse email.",
    emailMax: "L'adresse email est trop longue.",
    emailInvalid: "Cette adresse email ne semble pas valide.",
    phoneRequired: "Veuillez indiquer un numéro de téléphone.",
    phoneInvalid: "Ce numéro de téléphone ne semble pas valide.",
    serviceRequired: "Veuillez sélectionner un service.",
    messageMin: "Décrivez votre projet en au moins 20 caractères.",
    messageMax: "La description ne peut pas dépasser 4000 caractères.",
    consent: "Veuillez accepter la politique de confidentialité.",
  },
  en: {
    nameMin: "Please enter your name (at least 2 characters).",
    nameMax: "The name cannot exceed 80 characters.",
    companyMax: "The company name cannot exceed 120 characters.",
    emailRequired: "Please enter your email address.",
    emailMax: "The email address is too long.",
    emailInvalid: "This email address does not look valid.",
    phoneRequired: "Please enter a phone number.",
    phoneInvalid: "This phone number does not look valid.",
    serviceRequired: "Please select a service.",
    messageMin: "Describe your project in at least 20 characters.",
    messageMax: "The description cannot exceed 4000 characters.",
    consent: "Please accept the privacy policy.",
  },
};

export function createContactSchema(locale: Locale = defaultLocale) {
  const m = messages[locale];
  return z.object({
  name: text().pipe(
    z
      .string()
      .min(2, m.nameMin)
      .max(80, m.nameMax),
  ),
  company: text().pipe(
    z.string().max(120, m.companyMax),
  ),
  email: text().pipe(
    z
      .string()
      .min(1, m.emailRequired)
      .max(160, m.emailMax)
      .email(m.emailInvalid),
  ),
  phone: text().pipe(
    z
      .string()
      .min(1, m.phoneRequired)
      .regex(phoneRegex, m.phoneInvalid),
  ),
  service: text().pipe(z.string().min(1, m.serviceRequired)),
  budget: text(),
  message: text().pipe(
    z
      .string()
      .min(20, m.messageMin)
      .max(4000, m.messageMax),
  ),
  consent: z.preprocess(
    (v) => v === "on" || v === "true" || v === true,
    z.boolean().refine(Boolean, { message: m.consent }),
  ),
  // Anti-spam honeypot: must stay empty
  website: text(),
  // Client-side timing guard, in milliseconds
  elapsedMs: z.preprocess(
    (v) => (v === null || v === undefined || v === "" ? undefined : Number(v)),
    z.number().finite().optional(),
  ),
  });
}

export const contactSchema = createContactSchema(defaultLocale);

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactField = keyof Omit<ContactInput, "consent" | "website" | "elapsedMs">;

export type ContactResult =
  | { ok: true; message: string }
  | {
      ok: false;
      message: string;
      fieldErrors?: Partial<Record<ContactField | "consent", string>>;
    };

/** Read the locale posted by the client, falling back to French. */
export function localeFromFormData(formData: FormData): Locale {
  const raw = formData.get("locale");
  return typeof raw === "string" && isLocale(raw) ? raw : defaultLocale;
}

/** Localized top-level messages for the contact pipeline. */
export function contactMessages(locale: Locale) {
  const errors = dictionaries[locale].contact.form.errors;
  return {
    honeypotAck:
      locale === "fr"
        ? "Merci, votre demande a bien été envoyée."
        : "Thank you, your request has been sent.",
    invalidFields: errors.generic,
    tooFast: errors.tooFast,
    rateLimited:
      locale === "fr"
        ? "Trop de demandes envoyées récemment. Merci de réessayer dans quelques minutes ou de nous appeler directement."
        : "Too many requests sent recently. Please try again in a few minutes or call us directly.",
    turnstileFailed:
      locale === "fr"
        ? "La vérification anti-robot a échoué. Merci de réessayer."
        : "The anti-bot check failed. Please try again.",
    mailerUnavailable:
      locale === "fr"
        ? "L'envoi par email est momentanément indisponible. Merci de nous écrire directement à contact@devhipsters.tn ou de nous appeler au +216 52 777 819."
        : "Email delivery is temporarily unavailable. Please write to us directly at contact@devhipsters.tn or call +216 52 777 819.",
    success:
      locale === "fr"
        ? "Merci ! Votre demande nous est bien parvenue. Nous revenons vers vous sous 1 à 2 jours ouvrés."
        : "Thank you! Your request has reached us. We'll get back to you within 1–2 business days.",
    failure:
      locale === "fr"
        ? "Une erreur technique a empêché l'envoi. Merci de réessayer ou de nous contacter directement à contact@devhipsters.tn."
        : "A technical error prevented delivery. Please try again or contact us directly at contact@devhipsters.tn.",
  };
}
