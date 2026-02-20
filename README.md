# CampusStore

CampusStore est un mini site e-commerce en MERN.
Le but du projet était d'avoir une structure complète: auth, roles, CRUD produits, panier et commandes.
Un client peut mettre ses produits + acheter, et l'admin peut gérer derrière. 

## Stack

- Backend: Node.js, Express, MongoDB, Mongoose
- Frontend: React (Vite) + Tailwind CSS
- Auth: JWT

## Ce que le projet fait

- inscription / connexion
- role `client` et role `admin`
- CRUD produits
  - admin: peut gerer tous les produits
  - client: peut gérer ses propres produits
- panier (ajout / modif quantite / suppression)
- commande depuis le panier
- suivi des commandes cote client
- suivi + changement de statut cote admin

## Arborescence

```txt
projet-mern/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/
    .env.example
    package.json
  frontend/
    src/
      api/
      components/
      context/
      pages/
    .env.example
    package.json
  README.md
```

## Prerequis

- Node.js 18+
- npm
- MongoDB local ou Atlas

## Installation

### 1) Backend

```bash
cd backend
npm install
```

### 2) Frontend

```bash
cd ../frontend
npm install
```

## Variables d environnement

### Backend

Copie `backend/.env.example` en `backend/.env`.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/campusstore
JWT_SECRET=change_this_secret_key
JWT_EXPIRES_IN=7d
ADMIN_NAME=Admin CampusStore
ADMIN_EMAIL=admin@campusstore.fr
ADMIN_PASSWORD=admin12345
```

Note:
- au premier lancement, le compte admin est cree automatiquement si l'email n'existe pas déjà

### Frontend

Copie `frontend/.env.example` en `frontend/.env`.

```env
VITE_API_URL=http://localhost:5000/api
```

## Lancer le projet

Ouvre 2 terminaux.

### Terminal backend

```bash
cd backend
npm run dev
```

### Terminal frontend

```bash
cd frontend
npm run dev
```

Puis ouvre l URL Vite affichée (souvent `http://localhost:5173`).

## Comptes de test

### Admin

- email: valeur de `ADMIN_EMAIL`
- mot de passe: valeur de `ADMIN_PASSWORD`

### Client

- cree un compte depuis la page inscription

## API (routes principales)

Base URL: `http://localhost:5000/api`

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

### Produits

- `GET /products`
- `GET /products/:id`
- `GET /products/mine`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`

### Panier

- `GET /cart`
- `POST /cart/items`
- `PUT /cart/items/:productId`
- `DELETE /cart/items/:productId`
- `DELETE /cart`

### Commandes

- `POST /orders`
- `GET /orders/my`
- `GET /orders` (admin)
- `PATCH /orders/:id/status` (admin)

## Scripts npm

### Backend

- `npm run dev`: lance avec nodemon
- `npm start`: lance normal

### Frontend

- `npm run dev`: mode dev
- `npm run build`: build prod
- `npm run preview`: preview build

## Quelques infos techniques

- token stocke dans `localStorage` avec la cle `campusstore_token`
- verification des droits cote backend
- decrémentation du stock quand une commande est validee

## Idées d'améliorations plus tard

- vrai upload image (cloudinary/s3)
- paiement Stripe
- avis produits
- stats admin
- tests auto
