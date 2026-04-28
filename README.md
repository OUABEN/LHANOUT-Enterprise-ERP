# LHANOUT - Système de Gestion d'Inventaire Enterprise

LHANOUT est une solution complète de gestion d'inventaire moderne, conçue pour les entreprises locales (Maroc/Maghreb). Elle offre une interface premium, bilingue (Français/Arabe), et une architecture robuste.

## 🚀 Fonctionnalités

- **Tableau de Bord Analytics**: Visualisation en temps réel de la valeur du stock et des alertes critiques.
- **Gestion Hiérarchique**: Structure organisée par Famille -> Catégorie -> Produits.
- **Entrepôt Global**: Vue panoramique de tout l'inventaire sur une seule page.
- **Système de Promotion**: Gestion de campagnes de réduction avec dates de validité.
- **Gestion du Stock**: Ajustement rapide des niveaux de stock avec alertes de rupture.
- **Profil Administrateur**: Gestion sécurisée des identifiants.

## 🛠️ Stack Technique

- **Frontend**: React, Vite, Tailwind CSS, Lucide Icons.
- **Backend**: Node.js, Express, JWT, BcryptJS, Helmet.
- **Base de données**: PostgreSQL.

## 📦 Installation

### Prérequis
- Node.js (v18+)
- PostgreSQL (v14+)

### 1. Cloner le projet
```bash
git clone https://github.com/votre-username/lhanout-management.git
cd lhanout-management
```

### 2. Configurer le Backend
```bash
cd backend
npm install
# Créer un fichier .env basé sur .env.example et remplir vos accès DB
node setup_db.js # Pour initialiser les tables
node setup_promotions.js # Pour la table promotions
node populate_db.js # Pour injecter des données de démonstration
npm run dev
```

### 3. Configurer le Frontend
```bash
cd ../frontend
npm install
# Créer un fichier .env et ajouter :
# VITE_API_URL=http://localhost:5000/api
npm run dev
```

## 🔒 Sécurité

- **Authentification**: JWT avec expiration de 1h.
- **Protection**: Hashage des mots de passe avec BcryptJS.
- **Headers**: Utilisation de Helmet pour les en-têtes de sécurité HTTP.
- **CORS**: Configuration stricte des origines.
- **Validation**: Requêtes paramétrées pour prévenir les injections SQL.

## 📄 Licence
Propriété de LHANOUT Enterprise.
