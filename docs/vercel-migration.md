# Préparation Vercel — ÉMÉLYS

## Ce qui est prêt dans le dépôt

Le dépôt comporte désormais une entrée Express dédiée à Vercel dans `api/index.ts`. Elle expose les procédures tRPC publiques du formulaire via `/api/trpc` et un contrôle de service via `/api/health`. Le serveur Manus existant reste inchangé dans `server/_core/index.ts`.

Les routes de navigation React sont préservées grâce à `vercel.json`, qui redirige les routes non-API vers l’application Vite.

## Avant un déploiement réellement public

| Élément | Action requise sur Vercel |
|---|---|
| Base de données | Créer ou utiliser une base MySQL/TiDB externe, migrer les tables, puis fournir `DATABASE_URL`. La base Manus actuelle ne se transfère pas automatiquement. |
| E-mails | Ajouter `RESEND_API_KEY`, `EMAIL_FROM` et `PUBLIC_SITE_URL`. `PUBLIC_SITE_URL` doit être l’URL Vercel finale, par exemple `https://maisonemelys.com`, afin que les logos intégrés aux e-mails pointent vers le nouveau site. |
| Logo et photos | Les cinq actifs ÉMÉLYS doivent être publiés sous `client/public/brand/` dans le dépôt avant le déploiement Vercel. |
| Administration | `/admin` et `/compte` s’appuient sur Manus OAuth. Ajoutez `VITE_MANUS_AUTH_ENABLED=false` sur Vercel pour masquer ces parcours tant qu’une authentification externe n’a pas été mise en place. Le formulaire public fonctionne indépendamment. |

## Réglages Vercel une fois les prérequis prêts

| Champ | Valeur |
|---|---|
| Framework preset | Other |
| Install command | `pnpm install --frozen-lockfile` |
| Build command | `pnpm run build` |
| Output directory | `dist/public` |
| Root directory | `/` |

Ne changez les DNS de `maisonemelys.com` qu’après avoir validé la page, une nouvelle inscription, l’e-mail client et l’alerte propriétaire sur l’URL de préproduction Vercel.
