# Import manuel GitHub — ÉMÉLYS

## Contenu de l’archive

L’archive contient le code React, le serveur Express/tRPC, les schémas et migrations Drizzle, les tests, les configurations de construction, le verrouillage des dépendances et les notes du projet.

Les images de marque et de matières disponibles sont regroupées dans le dossier `export-assets/`. Les chemins actuellement utilisés par le site public sont des chemins Manus Storage ; lors d’un déploiement externe, copiez les fichiers voulus dans le stockage ou le dossier statique de l’hébergeur, puis remplacez uniquement leurs chemins dans le code.

## Import dans GitHub

1. Décompressez l’archive sur votre ordinateur.
2. Dans le dépôt GitHub souhaité, importez tout son contenu, y compris les fichiers cachés `.gitignore`, `.prettierignore` et `.prettierrc`.
3. Ne publiez jamais de fichier `.env` ni de clés secrètes.

## Déploiement Vercel

Le projet actuel dépend de services Manus pour l’authentification, la base de données, le stockage et l’e-mail. Avant un déploiement Vercel avec toutes les fonctionnalités actives, remplacez ou configurez ces services dans Vercel et renseignez ses variables d’environnement. L’interface, les composants, les styles et les contenus sont inclus dans l’archive.

## Vérification locale

```bash
pnpm install
pnpm check
pnpm test
pnpm dev
```
