# Dev Hipsters — Site corporate

Site vitrine premium **bilingue (FR / EN)** pour **Dev Hipsters**, agence digitale basée à Sousse (Tunisie).
Trois expertises : développement web & transformation digitale, marketing digital, studio de contenu.

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide

---

## 1. Démarrage

```bash
npm install
cp .env.example .env.local     # puis renseigner les variables (voir §3)
npm run dev                    # http://localhost:3000
```

Autres scripts :

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run typecheck` | Vérification TypeScript |

---

## 2. Architecture

```
src/
├── app/
│   ├── layout.tsx                 Racine minimale (métadonnées globales, fonts)
│   ├── [locale]/
│   │   ├── layout.tsx             <html lang/dir>, header, footer, JSON-LD
│   │   └── [[...slug]]/page.tsx   Route unique : résout (langue, slug) → page
│   ├── not-found.tsx              404 globale, bilingue
│   ├── actions/contact.ts         Server Action du formulaire
│   ├── sitemap.ts                 Sitemap FR + EN avec hreflang
│   ├── robots.ts                  robots.txt généré
│   └── globals.css                Design system (tokens, primitives)
├── middleware.ts                  "/" et anciennes URL → /fr (préfixe de langue)
├── views/                         Un composant par page (home, web, marketing, studio…)
├── components/
│   ├── brand/logo.tsx             Wordmark + emblème
│   ├── layout/                    Header, menu mobile, footer, FAB WhatsApp, sélecteur FR/EN
│   ├── sections/                  Blocs de page réutilisables
│   ├── forms/contact-form.tsx     Formulaire (validation, états, a11y)
│   └── ui/                        Reveal, SectionHeading, Atmosphere…
├── content/
│   ├── site.ts                    Coordonnées + libellés d'interface (`siteCopy[locale]`)
│   ├── services.ts                Divisions, méthode, valeurs, portfolio (`servicesCopy[locale]`)
│   └── dictionaries.ts            Contenus des 9 pages, FR + EN
├── i18n/config.ts                 Langues, slugs par langue, helpers d'URL
└── lib/
    ├── metadata.ts                Métadonnées + canonical + hreflang par page
    ├── contact-schema.ts          Schéma Zod localisé (FR/EN)
    ├── contact-service.ts         Pipeline : honeypot → validation → rate limit → envoi
    ├── mailer.ts                  Transport SMTP + emails HTML
    └── schema.ts                  Générateurs JSON-LD localisés
```

### Principes

- **Un seul endroit pour le contenu.** Textes, liens, coordonnées et listes de services
  vivent dans `src/content/`, par langue. Modifier une expertise se fait dans un fichier,
  pas dans 6 pages.
- **Une route, deux langues.** `src/app/[locale]/[[...slug]]` résout la paire
  `(langue, slug)` via `src/i18n/config.ts` : chaque page a donc son URL propre dans
  chaque langue (`/fr/developpement-web`, `/en/web-development`).
- **Server Components par défaut.** `"use client"` est réservé aux composants qui ont besoin
  du mouvement, d'un état ou d'événements (hero, formulaire, grilles animées).
- **Composants de section génériques** (`PageHero`, `FeatureList`, `SplitStatement`,
  `CtaBand`, `DivisionBlock`) pour garantir une cohérence visuelle entre pages.

---

## 3. Variables d'environnement

Copier `.env.example` → `.env.local`.

| Variable | Requis | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | oui | URL publique (`https://devhipsters.tn`). Utilisée pour canonical, OG, sitemap. |
| `SMTP_HOST` | **oui** | Serveur SMTP (ex. `smtp.gmail.com`, `smtp.o2switch.net`). |
| `SMTP_PORT` | oui | `465` (SSL) ou `587` (STARTTLS). |
| `SMTP_SECURE` | non | `true` pour le port 465. Déduit du port si absent. |
| `SMTP_USER` | oui | Identifiant SMTP. |
| `SMTP_PASSWORD` | oui | Mot de passe / mot de passe d'application. |
| `CONTACT_TO_EMAIL` | non | Destinataire des demandes (défaut : `contact@devhipsters.tn`). |
| `CONTACT_FROM_EMAIL` | non | Expéditeur (doit appartenir au domaine SMTP). |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | non | Anti-bot Cloudflare (actif seulement si les deux sont définies). |
| `WHATSAPP_CLOUD_TOKEN` / `WHATSAPP_PHONE_NUMBER_ID` / `WHATSAPP_RECIPIENT` | non | Réservé à une future notification WhatsApp. |

> Sans `SMTP_*`, le formulaire **ne prétend pas** avoir réussi : il affiche une erreur
> explicite invitant à écrire directement à `contact@devhipsters.tn`.

### Fournisseur email — exemples

- **Google Workspace / Gmail** : `smtp.gmail.com`, port `465`, mot de passe d'application
  (2FA obligatoire). L'alias d'expédition doit être validé dans le compte.
- **OVH / cPanel / o2switch** : `smtp.<domaine>`, port `465`.
- **Brevo / Resend / Mailgun** : identifiants SMTP fournis dans le dashboard du service.

---

## 4. Formulaire de contact — fonctionnel de bout en bout

`src/lib/contact-service.ts` exécute, dans l'ordre :

1. **Honeypot** — un champ caché rempli ⇒ requête ignorée silencieusement.
2. **Validation Zod** (`contact-schema.ts`) — nom, email, téléphone, service, message (≥ 20 car.), consentement.
3. **Garde de temporisation** — un formulaire rempli en moins de 2,5 s est rejeté.
4. **Limite de débit** — 5 demandes / 10 min / IP (en mémoire, suffisant sur VPS mono-instance ;
   remplacer par Redis/KV en serverless multi-instance).
5. **Cloudflare Turnstile** (optionnel).
6. **Envoi SMTP réel** — email de notification interne (avec `reply-to` du prospect)
   + email de confirmation au prospect.

Les erreurs de validation sont renvoyées par champ et affichées en français.
Aucun succès n'est affiché si l'email n'est pas parti.

---

## 5. Design system

| Token | Valeur | Usage |
| --- | --- | --- |
| `ink` | `#07080A` | Fond principal |
| `ink-950/900/800` | `#050608` → `#0F1216` | Surfaces, dégradés |
| `bone` | `#F4F2EC` | Texte principal |
| `bone-dim` | `#C9C7C0` | Texte secondaire |
| `muted` | `#8A8F98` | Texte tertiaire, labels |
| `lime` | `#C9FA45` | Accent unique (CTA, focus, statuts) |

Typographie : **Space Grotesk Variable** (display, via `@fontsource-variable`),
**Inter Variable** (corps de texte). Polices auto-hébergées — aucune requête tierce, aucun CLS.

Échelle de titres éditoriale `display-xl / lg / md / sm` basée sur `clamp()`.
Primitives utilitaires `.shell`, `.eyebrow`, `.btn-primary`, `.btn-ghost`, `.card-surface`, `.noise`.

### Mouvement

- Reveals au scroll (`Reveal`, `Stagger`, `LinesReveal`), parallaxe légère sur le hero et le studio.
- Toutes les animations sont désactivées sous `prefers-reduced-motion: reduce` (CSS + `useReducedMotion`).
- Pas de canvas, pas de boucle JS permanente : uniquement CSS transforms et IntersectionObserver.

---

## 6. SEO

- Titres et descriptions uniques par page, `metadataBase`, canonical, Open Graph + Twitter Card.
- Carte de partage dédiée `public/images/og.jpg` (1200 × 630).
- Données structurées : `Organization`, `ProfessionalService` (LocalBusiness), `WebSite`,
  `BreadcrumbList`, `Service` — par page, là où c'est pertinent.
- `sitemap.xml` et `robots.txt` générés par Next.
- Hiérarchie sémantique : un seul `<h1>` par page, sections `<section>` avec `aria-labelledby` implicite,
  liens internes descriptifs, `alt` rédigés pour chaque image de contenu.
- Mots-clés ciblés intégrés naturellement dans les contenus FR (agence digitale Tunisie,
  développement web Tunisie, agence web Sousse, marketing digital Tunisie, production vidéo Sousse…).

---

## 7. Internationalisation (FR + EN)

Le site est **entièrement bilingue**, le français restant la langue par défaut.

| Langue | URLs | `<html lang>` |
| --- | --- | --- |
| Français (défaut) | `/fr`, `/fr/expertises`, `/fr/developpement-web`, `/fr/marketing-digital`, `/fr/studio-contenu`, `/fr/a-propos`, `/fr/contact`, `/fr/mentions-legales`, `/fr/confidentialite` | `fr-TN` |
| English | `/en`, `/en/expertise`, `/en/web-development`, `/en/digital-marketing`, `/en/content-studio`, `/en/about`, `/en/contact`, `/en/legal-notice`, `/en/privacy` | `en` |

- `/` et toute ancienne URL sans préfixe sont redirigés (308) vers leur équivalent `/fr`.
- Chaque page déclare `alternates.languages` (hreflang `fr-TN`, `en`, `x-default`),
  un canonical propre et des Open Graph localisés.
- Le sélecteur FR / EN du header et du menu mobile **conserve la page courante**.
- Le formulaire de contact renvoie ses messages de validation dans la langue de la page.
- Le sitemap liste les deux langues avec leurs alternates.

### Ajouter une langue (arabe, par exemple)

1. Ajouter la langue à `locales` et son entrée dans `slugs` (`src/i18n/config.ts`).
2. `localeDir` passe à `rtl` pour cette langue : `<html dir>` suit automatiquement.
3. Ajouter la traduction complète dans `dictionaries.ts`, `siteCopy` et `servicesCopy`.
4. Ajouter la langue aux listes `keywords` de `src/app/[locale]/layout.tsx`.

---

## 8. Déploiement

### Vercel (recommandé)

1. Importer le dépôt, framework détecté automatiquement.
2. Renseigner les variables d'environnement du §3 (Production + Preview).
3. Déployer. `npm run build` est exécuté automatiquement.

### VPS / Node (Hostinger, o2switch, OVH…)

```bash
npm ci
npm run build
NODE_ENV=production npm run start   # port 3000 par défaut
```

Placer Nginx en reverse proxy avec HTTPS, et un gestionnaire de processus
(`pm2 start npm --name devhipsters -- run start`).

> Le rate limiting du formulaire est en mémoire : sur une plateforme serverless
> multi-instances (Vercel), remplacer le `Map` de `src/lib/contact-service.ts`
> par un stockage partagé (Upstash Redis, Vercel KV…).

### Après mise en ligne

- Mettre à jour `NEXT_PUBLIC_SITE_URL`.
- Vérifier la délivrabilité email (SPF/DKIM du domaine).
- Soumettre `sitemap.xml` dans Google Search Console.
- Remplacer les placeholders : réseaux sociaux (`src/content/site.ts`) et réalisations
  (`portfolio` dans `src/content/services.ts`).

---

## 9. Contenus à compléter (placeholders assumés)

| Élément | Emplacement |
| --- | --- |
| Liens réseaux sociaux | `socials` dans `src/content/site.ts` |
| Photographies définitives (studio, réalisations) | `public/images/` (mêmes noms de fichiers) |

### Portrait du dirigeant

Le portrait de Mohamed Amine Knani apparaît **une seule fois par page** : dans le bloc
« Direction » de la page Agence (sans légende), dans le bandeau de l'accueil et en vignette
sur la page Contact. Il est décliné en trois recadrages :

| Fichier | Usage |
| --- | --- |
| `public/images/director.jpg` | Page Agence (bloc direction, 4:5) et carte contact |
| `public/images/director-wide.jpg` | Bandeau CTA de l'accueil (format large) |
| `public/images/og-director.jpg` | Carte de partage de la page Agence |

La page Agence n'affiche pas la photo dans son hero : celui-ci porte la plaque de marque
(emblème + mot-symbole), pour ne pas montrer deux fois le même portrait.

Remplacer la photo d'origine se fait dans `/tmp` puis via `sharp`, ou plus simplement en
réécrivant ces trois fichiers aux mêmes dimensions. La couleur de fond (bleu nuit) a été
ramenée vers le charbon de la charte, avec un vignettage pour rester lisible sur `--ink`.

### Identité visuelle

Le logo officiel (tête de cerf + sigle `{/}`, mot-symbole italique) a été vectorisé
depuis le PNG fourni :

| Fichier | Rôle |
| --- | --- |
| `src/components/brand/logo.tsx` | Composants `<Emblem />`, `<Wordmark />`, `<Logo />` (tracés SVG inline) |
| `public/images/logo-emblem.svg` | Emblème seul, `currentColor` |
| `public/images/logo-wordmark.svg` | Mot-symbole seul, `currentColor` |
| `public/icon.svg`, `public/icon.png`, `public/apple-icon.png` | Favicon et icône d'application |

Les deux SVG utilisent `currentColor` : changez la couleur du texte parent pour les
recolorer (lime, bone, noir…). Dans l'emblème, le `{/}` est une **découpe**
(`fill-rule="evenodd"`), il prend donc automatiquement la couleur du fond sur lequel
l'emblème est posé — c'est le comportement du fichier original.

Aucun témoignage client, chiffre de performance, certification ou partenariat n'a été inventé.
Le studio de contenu est explicitement présenté comme **en préparation**, avec demandes ouvertes.
