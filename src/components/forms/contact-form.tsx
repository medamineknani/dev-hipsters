"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, Check, Loader2, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { submitContact } from "@/app/actions/contact";
import { budgetOptions, serviceOptions } from "@/content/services";
import { site, whatsappUrl } from "@/content/site";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

type Errors = Partial<Record<string, string>>;

const servicePresets: Record<string, string> = {
  web: "Site web corporate / vitrine",
  ecommerce: "E-commerce",
  app: "Application web / plateforme métier",
  transformation: "Transformation digitale",
  marketing: "Stratégie & marketing digital",
  social: "Réseaux sociaux & contenu",
  ads: "Publicité payante",
  studio: "Production vidéo / photo",
};

const fieldBase =
  "w-full border border-white/[0.14] bg-ink-900/60 px-4 py-3.5 text-[0.92rem] text-bone placeholder:text-muted/60 transition-colors duration-300 focus:border-lime focus:outline-none focus:ring-0 disabled:opacity-60";
const labelBase =
  "mb-2 block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-bone/55";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const mountedRef = useRef<number>(Date.now());
  const startedRef = useRef<number>(0);
  const searchParams = useSearchParams();
  const reduce = useReducedMotion();

  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [service, setService] = useState("");
  const [liveMessage, setLiveMessage] = useState("");

  const preset = searchParams.get("service");
  useEffect(() => {
    if (preset && servicePresets[preset]) setService(servicePresets[preset]);
  }, [preset]);

  const bottomLine = useMemo(
    () =>
      `Un projet en tête ? Écrivez-nous directement : ${site.email} — ${site.phone}`,
    [],
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (status === "submitting") return;

    const formData = new FormData(form);
    formData.set("elapsedMs", String((Date.now() - (startedRef.current || mountedRef.current))));
    if (!startedRef.current) startedRef.current = Date.now();

    // Client-side pass: validate required fields before hitting the network
    const localErrors: Errors = {};
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const consent = formData.get("consent");

    if (name.length < 2) localErrors.name = "Veuillez indiquer votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      localErrors.email = "Adresse email invalide.";
    if (!/^[+()\s\d.-]{7,24}$/.test(phone))
      localErrors.phone = "Numéro de téléphone invalide.";
    if (!service) localErrors.service = "Veuillez sélectionner un service.";
    if (message.length < 20)
      localErrors.message = "Décrivez votre projet en au moins 20 caractères.";
    if (!consent) localErrors.consent = "Merci d'accepter la politique de confidentialité.";

    if (Object.keys(localErrors).length) {
      setErrors(localErrors);
      setStatus("error");
      setFeedback("Certains champs doivent être corrigés.");
      setLiveMessage("Le formulaire contient des erreurs.");
      focusFirstError(localErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback("");
    setLiveMessage("Envoi de votre demande en cours.");

    try {
      const result = await submitContact(formData);

      if (result.ok) {
        setStatus("success");
        setFeedback(result.message);
        setLiveMessage(result.message);
        form.reset();
        setService("");
      } else {
        setStatus("error");
        setFeedback(result.message);
        setLiveMessage(result.message);
        if (result.fieldErrors) {
          setErrors(result.fieldErrors as Errors);
          focusFirstError(result.fieldErrors as Errors);
        }
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Impossible de joindre le serveur. Vérifiez votre connexion ou écrivez-nous à contact@devhipsters.tn.",
      );
      setLiveMessage("Échec de l'envoi.");
    }
  }

  function focusFirstError(fieldErrors: Errors) {
    const first = Object.keys(fieldErrors)[0];
    if (!first) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
    el?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  }

  const disabled = status === "submitting";

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="border border-lime/30 bg-lime/[0.04] p-8 md:p-10"
            role="status"
          >
            <span className="flex h-12 w-12 items-center justify-center border border-lime bg-lime text-ink">
              <Check className="h-5 w-5" aria-hidden strokeWidth={2.5} />
            </span>
            <h2 className="mt-6 font-display text-[1.5rem] uppercase leading-tight text-bone">
              Demande envoyée
            </h2>
            <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-bone-dim/70">
              {feedback}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappUrl("Bonjour, je viens d'envoyer une demande via votre site.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !border-lime/40 !text-lime"
              >
                <span>Continuer sur WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setFeedback("");
                }}
                className="btn btn-ghost"
              >
                <span>Envoyer une autre demande</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
            aria-describedby="form-status"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Nom complet"
                name="name"
                placeholder="Votre nom"
                required
                error={errors.name}
                disabled={disabled}
                autoComplete="name"
              />
              <Field
                label="Société"
                name="company"
                placeholder="Nom de votre entreprise (optionnel)"
                error={errors.company}
                disabled={disabled}
                autoComplete="organization"
              />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="vous@entreprise.tn"
                required
                error={errors.email}
                disabled={disabled}
                autoComplete="email"
                inputMode="email"
              />
              <Field
                label="Téléphone"
                name="phone"
                type="tel"
                placeholder="+216 __ ___ ___"
                required
                error={errors.phone}
                disabled={disabled}
                autoComplete="tel"
                inputMode="tel"
              />

              <div>
                <label htmlFor="service" className={labelBase}>
                  Service souhaité <span className="text-lime">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  disabled={disabled}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "service-error" : undefined}
                  className={cn(fieldBase, "appearance-none pr-10", !service && "text-muted/70")}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238A8F98' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 1rem center",
                  }}
                >
                  <option value="" disabled>
                    Sélectionner…
                  </option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-ink-900 text-bone">
                      {opt}
                    </option>
                  ))}
                </select>
                <FieldError id="service-error" message={errors.service} />
              </div>

              <div>
                <label htmlFor="budget" className={labelBase}>
                  Budget <span className="normal-case tracking-normal text-muted">(optionnel)</span>
                </label>
                <select
                  id="budget"
                  name="budget"
                  disabled={disabled}
                  defaultValue=""
                  className={cn(fieldBase, "appearance-none pr-10")}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238A8F98' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 1rem center",
                  }}
                >
                  <option value="">Non précisé</option>
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-ink-900 text-bone">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelBase}>
                Votre projet <span className="text-lime">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                disabled={disabled}
                placeholder="Décrivez votre contexte, vos objectifs et votre échéance. Plus vous êtes précis, plus notre réponse sera utile."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : "message-hint"}
                className={cn(fieldBase, "resize-y leading-relaxed")}
              />
              {errors.message ? (
                <FieldError id="message-error" message={errors.message} />
              ) : (
                <p id="message-hint" className="mt-2 text-[0.72rem] text-muted">
                  20 caractères minimum.
                </p>
              )}
            </div>

            {/* Honeypot — hidden from humans and assistive tech */}
            <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
              <label htmlFor="website">Site web</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div>
              <label
                htmlFor="consent"
                className={cn(
                  "flex cursor-pointer items-start gap-3 text-[0.82rem] leading-relaxed text-bone-dim/65",
                  errors.consent && "text-[#ff9c8f]",
                )}
              >
                <span className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    disabled={disabled}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "consent-error" : undefined}
                    className="peer h-4 w-4 cursor-pointer appearance-none border border-white/30 bg-transparent transition-colors checked:border-lime checked:bg-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime disabled:opacity-50"
                  />
                  <Check
                    className="pointer-events-none absolute h-3 w-3 scale-50 text-ink opacity-0 transition-all duration-200 peer-checked:scale-100 peer-checked:opacity-100"
                    strokeWidth={3}
                    aria-hidden
                  />
                </span>
                <span>
                  J'accepte que mes informations soient utilisées pour répondre à ma
                  demande, conformément à la{" "}
                  <a href="/confidentialite" className="text-lime underline underline-offset-2">
                    politique de confidentialité
                  </a>
                  . <span className="text-lime">*</span>
                </span>
              </label>
              <FieldError id="consent-error" message={errors.consent} />
            </div>

            {/* Status banner */}
            <AnimatePresence>
              {status === "error" && feedback && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  role="alert"
                  className="overflow-hidden"
                >
                  <div className="flex items-start gap-3 border border-[#ff6b57]/35 bg-[#ff6b57]/[0.06] px-4 py-3.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff9c8f]" aria-hidden />
                    <div>
                      <p className="text-[0.86rem] leading-relaxed text-[#ffb4a8]">
                        {feedback}
                      </p>
                      <a
                        href={`mailto:${site.email}`}
                        className="mt-1 inline-block text-[0.8rem] text-lime underline underline-offset-2"
                      >
                        Écrire à {site.email}
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={disabled}
                className="btn btn-primary group w-full sm:w-auto"
              >
                <span>
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      Envoyer ma demande
                      <Send className="h-3.5 w-3.5" aria-hidden />
                    </>
                  )}
                </span>
              </button>
              <p className="text-[0.72rem] leading-relaxed text-muted">
                Réponse sous 1 à 2 jours ouvrés.
                <br className="hidden sm:block" /> Vos données ne sont jamais revendues.
              </p>
            </div>

            <p id="form-status" className="sr-only" aria-live="polite" aria-atomic="true">
              {liveMessage}
            </p>
            <p className="sr-only">{bottomLine}</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  name,
  error,
  required,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelBase}>
        {label} {required && <span className="text-lime">*</span>}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(fieldBase, error && "border-[#ff6b57]/60")}
        {...props}
      />
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-[0.74rem] text-[#ff9c8f]">
      <AlertCircle className="h-3 w-3 shrink-0" aria-hidden />
      {message}
    </p>
  );
}
