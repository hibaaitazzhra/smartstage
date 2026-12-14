# SmartStage

Application full stack de consultation et de gestion des offres de stage .

**Étudiante :**   Ait Azzhra Hiba

## Architecture

```mermaid
flowchart LR
  A[React + Vite + Tailwind] -->|HTTP JSON| B[Controller NestJS]
  B --> C[Service NestJS]
  C --> D[Prisma]
  D --> E[(MySQL smartstage)]
```

## Prérequis
- Node.js 22 LTS, pnpm 10 (`npm i -g pnpm@10`)
- XAMPP (Apache + MySQL) et phpMyAdmin

## Installation et lancement

### 1. Base de données
1. Démarrer Apache et MySQL dans XAMPP.
2. Dans phpMyAdmin, créer une base **vide** nommée `smartstage` (aucune table manuelle).

### 2. Backend (http://localhost:3000)
```bash
cd backend
cp .env.example .env        # adapter DATABASE_URL si besoin
pnpm install
pnpm prisma migrate dev --name init   # ou : pnpm prisma db push
pnpm prisma generate
pnpm start:dev
```
La table `stages` est créée par Prisma. Insérer les données initiales avec `docs/seed.sql` (ou l'onglet Insérer de phpMyAdmin). Requêtes de consultation : `docs/requetes.sql`.

### 3. Frontend (http://localhost:5173)
```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev
```
Mettre `VITE_USE_MOCK=true` dans `.env` pour utiliser les données simulées sans backend.

## API REST
| Méthode | Route | Fonction |
|---|---|---|
| GET | /stages | Liste |
| GET | /stages/:id | Détails (404 si absent) |
| GET | /stages/ville/:ville | Filtre par ville |
| POST | /stages | Ajout |
| PATCH | /stages/:id | Modification |
| DELETE | /stages/:id | Suppression |

## Captures d'écran


### Liste des offres
![Liste des offres](docs/screenshots/liste.png)

### Détails d'une offre
![Détails](docs/screenshots/details.png)

### Formulaire d'ajout
![Formulaire](docs/screenshots/formulaire.png)

### Base de données (phpMyAdmin)
![phpMyAdmin](docs/screenshots/phpmyadmin.png)

