# Mately Task

Une application simple de gestion de tâches composée d'un backend Node.js + MongoDB et d'un frontend React Native.

## Aperçu
- Backend: Node.js + MongoDB
- Frontend: React Native
- But: lister des tâches, récupérer les tâches créées après une date, et générer des tâches simulées

## Prérequis
- Node.js (>= 16 recommandé)
- npm
- MongoDB (URI pour la connexion)
- Expo CLI 

## Configuration
- Backend se connecte à MongoDB grâce à la variable d'environnement `MONGODB_URI`.
- Frontend pointe par défaut vers une API publique dans `frontend/src/services/api.ts`:
  - `API_BASE = 'https://mately-task.onrender.com/api'`
  - Si vous exécutez le backend localement, mettez à jour `API_BASE` pour pointer sur `http://<votre-ip>:3000/api`.

## Démarrage local

### Backend
1. Installer les dépendances et démarrer en environnement de développement (nodemon):

```powershell
cd backend
npm install
$env:MONGODB_URI = "<votre_mongodb_uri>"
npm run dev
```

2. Démarrer en production / sans nodemon:

```powershell
cd backend
$env:MONGODB_URI = "<votre_mongodb_uri>"
npm start
```

Le serveur écoute par défaut sur le port `3000`.

Endpoints principaux:
- GET /api/tasks?after=<isoDate>  — récupérer jusqu'à 20 tâches créées après la date fournie (triées décroissant)
- POST /api/tasks/simulate       — créer des tâches simulées (10 tasks réparties dans le temps)

### Frontend
1. Installer les dépendances et démarrer Expo:

```powershell
cd frontend
npm install
npm start
```

- Pour lancer directement sur un appareil Android/IOS depuis Expo, vous pouvez utiliser `npm run android` ou `npm run ios` (voir `package.json`).
