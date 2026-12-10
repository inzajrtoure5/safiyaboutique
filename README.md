# SAFIYA BOUTIQUE

Application e-commerce de SAFIYA BOUTIQUE. Le projet comprend une interface Next.js, une API Express et une base MySQL.

## Technologies

- Frontend : Next.js 14, React 18, TypeScript et Tailwind CSS
- Backend : Node.js et Express
- Base de données : MySQL
- Images des articles : Cloudinary

## Prérequis

- Node.js 18 ou supérieur et npm
- Un serveur MySQL
- Un compte Cloudinary pour téléverser les images des articles

## Installation

Installer les dépendances à la racine et celles du client :

```bash
npm install
cd client
npm install
cd ..
```

Créer une base MySQL vide, puis créer le fichier `.env` à la racine :

```sql
CREATE DATABASE safiya_boutique CHARACTER SET utf8mb4;
```

```env
PORT=5000
FRONTEND_URL=http://localhost:3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=safiya_boutique
DB_USER=<utilisateur_mysql>
DB_PASSWORD=<mot_de_passe_mysql>
JWT_SECRET=<secret_long_et_aleatoire>
CLOUDINARY_CLOUD_NAME=<nom_du_cloud>
CLOUDINARY_API_KEY=<cle_api>
CLOUDINARY_API_SECRET=<secret_api>
```

Créer `client/.env.local` pour indiquer l'URL de l'API :

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Le serveur crée les tables et les paramètres manquants au démarrage. La base MySQL elle-même doit déjà exister. Ne partagez pas les fichiers d'environnement ni les secrets Cloudinary ou JWT.

## Développement

Depuis la racine du projet, lancer le serveur et le client :

```bash
npm run dev
```

Ils peuvent aussi être lancés séparément : `npm run server` à la racine et `npm run dev` dans `client/`.

- Site : http://localhost:3000
- Administration : http://localhost:3000/admin
- API : http://localhost:5000/api

La base de données crée un compte administrateur initial `admin` avec un mot de passe temporaire défini dans le code. Changez-le avant toute mise en ligne. Définissez également `JWT_SECRET` avec une valeur forte et unique.

## Fonctionnalités

- Catalogue d'articles avec recherche, filtres et panier
- Administration des articles, catégories, packs et commandes
- Paramètres de contact, livraison et réseaux sociaux
- Envoi des images d'articles vers Cloudinary
- Création de commandes avec choix de contact par WhatsApp
- Calcul de promotions sur les packs selon leur configuration
- Suivi des visites par adresse IP et agent utilisateur; la localisation peut rester inconnue

### Limites actuelles

- Le paiement WAVE est désactivé par défaut. Le code génère un lien et un QR code, mais ne confirme pas automatiquement le statut d'une transaction. N'activez pas ce moyen de paiement avant validation du parcours marchand.
- La commande WhatsApp prépare un message et enregistre la commande; le client doit encore envoyer le message et le suivi est manuel.
- Les packs et leurs réductions ne sont visibles que s'ils sont configurés et actifs. Le pourcentage dépend de la configuration; il n'est pas toujours de 5 %.
- Le suivi des visiteurs ne fournit pas de géolocalisation précise.

## Production

Le backend et le frontend doivent être déployés comme deux services configurés pour communiquer :

- Backend : `npm start`; définir les variables MySQL, Cloudinary, `JWT_SECRET`, `FRONTEND_URL` et `PORT` dans l'environnement d'hébergement.
- Frontend : construire avec `npm run build` depuis `client/` et définir `NEXT_PUBLIC_API_URL` avec l'URL publique de l'API ainsi que `NEXT_PUBLIC_SITE_URL` avec le domaine public du site.

Les configurations Railway et Render présentes dans le dépôt démarrent le backend, pas le frontend. Le backend n'accepte que l'origine configurée dans `FRONTEND_URL`.

## Base de données

Les tables sont initialisées automatiquement au lancement du backend : `admins`, `admin_logs`, `types_articles`, `articles`, `pac`, `visiteurs`, `commandes`, `parametres`, `pack_visiteurs_config`, `contenus_legaux` et `frais_livraison_communes`.

`npm run reset-db` supprime puis recrée la base. Cette commande détruit les données : ne l'exécutez pas sur une base à conserver. `npm run migrate-to-mysql` est réservé à la migration d'une ancienne base SQLite existante.

## Vérification

`npm run build` à la racine construit le frontend. Aucun script de tests automatisés n'est actuellement défini dans les scripts npm du projet.

