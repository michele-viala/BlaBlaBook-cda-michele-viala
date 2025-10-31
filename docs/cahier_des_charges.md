# **BlaBlaBook – Cahier des charges**

## 1. Présentation générale du projet
**BlaBlaBook** est une plateforme web communautaire destinée aux passionnés de lecture souhaitant mieux gérer leurs ouvrages, partager leurs impressions et découvrir de nouvelles œuvres littéraires.

Le site met l’accent sur :
- La création d’un espace personnel  
- La navigation dans une base de données de livres enrichie  
- La mise en relation des lecteurs grâce à des fonctionnalités sociales  

**Objectif global** : centraliser l’expérience de lecture sur un support moderne, ergonomique et convivial.

---

## 2. Contexte et justification
Dans un environnement où l’offre littéraire devient de plus en plus vaste, les lecteurs ont du mal à :
- Suivre leurs lectures  
- Découvrir de nouveaux ouvrages pertinents  
- Échanger avec une communauté partageant les mêmes centres d’intérêt  

**BlaBlaBook** répond à ces besoins en proposant un espace numérique centralisé et social autour du livre.

---

## 3. Public cible
- Lecteurs occasionnels souhaitant tenir un suivi simple  
- Passionnés cherchant à découvrir de nouvelles pépites littéraires  
- Utilisateurs intéressés par des interactions communautaires  
- Curieux voulant explorer la plateforme sans inscription immédiate  

---

## 4. Problématiques rencontrées
- **Découverte complexe** : difficulté à identifier des ouvrages adaptés aux goûts de l’utilisateur  
- **Manque d’outils de gestion** : absence d’un espace clair pour classer ses lectures  
- **Visibilité limitée des avis** : notes peu contextualisées et dispersées  
- **Identité numérique restreinte** : peu d’options de personnalisation et d’historique  
- **Accès restreint aux visiteurs** : obligation d’inscription avant la découverte  
- **Conformité légale floue** : manque de transparence sur la protection des données  

---

## 5. Objectifs fonctionnels

### 5.1. Module de découverte intelligent
- Filtrage avancé (genres, auteurs, éditeurs, notation)  
- Suggestions basées sur les tendances et l’historique de lecture  

### 5.2. Bibliothèque personnelle
- Classement par statut : lus, en cours, à lire  
- Possibilité d’ajouter, retirer et trier les livres  
- Interface claire et intuitive  

### 5.3. Évaluation communautaire
- Système de notation simple  
- Calcul d’un score global visible  
- Fonction “commentaire” prévue ultérieurement  

### 5.4. Profil personnalisé
- Avatar, biographie courte, centres d’intérêt  
- Historique de lecture visible  

### 5.5. Accès visiteurs non connectés
- Consultation partielle du catalogue  
- Aperçu des meilleures notes  
- Pages informatives accessibles  

### 5.6. Transparence juridique
- Page RGPD explicative  
- Mentions légales complètes  
- Formulaire de contact administratif  

---

## 6. Objectifs ergonomiques
La plateforme doit :
- Être simple et intuitive dès la première utilisation  
- Présenter une structure claire et hiérarchisée  
- Être responsive (adaptée à tous les écrans)  
- Réduire au minimum le nombre de clics nécessaires  

---

## 7. Objectifs techniques
- Base de données structurée (livres, utilisateurs, notations)  
- Authentification sécurisée  
- Chiffrement des données sensibles  
- API interne évolutive  
- Architecture scalable et modulaire  

---

## 8. Contraintes

### 8.1. Légales
- Respect du RGPD  
- Mentions légales obligatoires  
- Politique de confidentialité claire  

### 8.2. Techniques
- Serveur sécurisé  
- Outils garantissant l’évolutivité  
- Anticipation de la montée en charge  

---

## 9. Périmètre fonctionnel (version initiale)

### Fonctionnalités incluses dès la version initiale :
- Inscription / connexion  
- Consultation du catalogue  
- Recherche avancée  
- Système de notation  
- Bibliothèque personnelle  
- Personnalisation du profil  
- Accès visiteur restreint  
- Mentions légales et RGPD  

### Fonctionnalités envisagées à moyen terme :
- Commentaires détaillés  
- Discussions entre utilisateurs  
- Clubs de lecture virtuels  
- Système d’amis  

---

## 10. Valeur ajoutée
- Centralisation complète de l’activité littéraire  
- Gamification possible à long terme  
- Mise en avant des tendances communautaires  
- Renforcement du lien entre lecteurs  

---

## 11. Vision évolutive
À long terme, **BlaBlaBook** proposera :
- Des challenges de lecture mensuels  
- Des collections thématiques  
- Des statistiques de lecture (pages, genres favoris)  
- Une messagerie privée et d’autres interactions sociales  

---

## 12. Conclusion
**BlaBlaBook** ambitionne de devenir une plateforme riche, intuitive et sociale autour de la lecture.  
Elle permettra aux utilisateurs d’organiser leurs lectures, découvrir de nouveaux livres et rejoindre une communauté active tout en respectant leur vie privée.

---

# **MVP – Minimum Viable Product**

## 1. Page d’accueil
**Objectif** : présenter BlaBlaBook et inviter à la découverte.

**Contenu :**
- Bannière avec logo, slogan et formulaire de connexion  
- Brève présentation de la mission du site  
- Sélection aléatoire de 6 à 8 livres variés (titre, auteur, couverture)  
- Barre de recherche accessible dès l’en-tête  

---

## 2. Système d’inscription et de connexion
**Objectif** : permettre la création et la gestion de compte utilisateur.

**Fonctionnalités :**
- Inscription : email, mot de passe, pseudo  
- Connexion : email + mot de passe, lien “mot de passe oublié”  
- Validation : email de confirmation automatique  

---

## 3. Gestion de la bibliothèque personnelle
**Objectif** : organiser les lectures par statut.

**Fonctionnalités :**
- Ajout d’un livre via la recherche ou la fiche détail  
- Catégorisation : À lire, En cours, Lus  
- Retrait sans suppression de la base  
- Tri par titre, auteur ou date d’ajout  

---

## 4. Recherche et découverte
**Objectif** : offrir un moteur de recherche performant.

**Fonctionnalités :**
- Recherche par titre, auteur ou genre  
- Résultats paginés avec couverture, titre et auteur  

---

## 5. Page de détail d’un livre
**Objectif** : présenter toutes les informations clés.

**Contenu :**
- Titre, auteur, couverture, éditeur, année, nombre de pages  
- Résumé (synopsis)  
- Boutons d’action : *Ajouter à ma bibliothèque*, *Partager*  

---

## 6. Évolutions envisagées
### Catégories
- Accès à la liste des catégories  
- Consultation des livres par catégorie  

### Recherche avancée
- Filtrage par genre, note, date de publication  
- Résultats paginés détaillés  

### Commentaires
- Possibilité de donner un avis sur un livre  
- Nécessité d’un rôle administrateur pour modérer les avis  

---

# **Architecture et Technologies**

## Architecture générale
Structure en trois couches : **Frontend**, **Backend** et **Base de données**, pour une séparation claire des responsabilités.  
Le projet est entièrement développé en **TypeScript** pour une meilleure fiabilité et productivité.

---

## Frontend
**Framework** : Svelte 5

**Avantages :**
- Simplicité et performance  
- Réactivité optimale via les runes  
- Design responsive et mobile-first  
- Build rapide grâce à Vite  

---

## Backend
**Technologies** : Node.js 24 et Express.js 5

**Librairies principales :**
- zod (validation)  
- jwt (authentification)  
- argon2 (hachage mots de passe)  
- helmet (sécurisation HTTP)  
- cors (requêtes cross-origin)  

**ORM** : Prisma (intégration fluide avec TypeScript)

---

## Base de données
**Système** : PostgreSQL 17

**Avantages :**
- Modélisation relationnelle des entités (livres, membres, bibliothèques)  
- Compatibilité native avec Prisma  

---

## API externes
- Google Books API  
- Open Library API  

Permettent la **recherche** et **l’import de livres**.

---

## Versioning et collaboration
**Outils :** Git + GitHub  
**Pratiques :**
- Branches de développement  
- Pull requests et code reviews  

---

## Outils de développement
- **Vite** : build rapide pour le frontend  
- **ESLint** : cohérence du code  
- **Vitest** : tests unitaires et d’intégration backend  

---

# **Étude de faisabilité**

| Technologie / API | Type | Compatible navigateurs | Détails principaux |
|--------------------|------|-------------------------|--------------------|
| Svelte 5 | Frontend (framework JS) | ✅ Chrome, ✅ Firefox, ✅ Edge, ✅ Safari, ⚠️ Opera, ✅ Mobiles récents | Compile en JS standard (ES2017+), supporte les modules ES et fetch() |
| Node.js 24 | Backend (serveur) | ❌ Non applicable | Exécution côté serveur uniquement |
| Express.js 5 | Backend (framework serveur) | ❌ Non applicable | Fournit les API HTTP consommées par le navigateur |
| Prisma | ORM (base de données) | ❌ Non applicable | Géré côté serveur via Node.js |
| PostgreSQL 17 | Base de données | ❌ Non applicable | Aucune interaction directe avec le navigateur |
| zod | Validation (serveur / client possible) | ✅ Compatible via JS standard | Peut être utilisé dans le navigateur |
| jwt | Authentification (serveur) | ✅ Compatible via cookies / headers HTTP | Le navigateur envoie les tokens, traitement côté serveur |
| argon2 | Hachage de mots de passe | ❌ Serveur uniquement | Calcul trop lourd pour le navigateur |
| helmet | Sécurisation HTTP | ❌ Serveur uniquement | Configure les en-têtes HTTP |
| cors | Gestion Cross-Origin | ✅ Tous navigateurs modernes | Prise en charge des requêtes CORS |
| Google Books API | API externe | ✅ Tous navigateurs modernes | Accès via fetch() ou axios, format JSON |
| Open Library API | API externe | ✅ Tous navigateurs modernes | Accès via fetch(), format JSON |

---

## Compatibilité Navigateur – Versions Minimales Recommandées
**Projet :** Stack Svelte 5 / Node.js 24 / Express 5 / PostgreSQL 17

### Versions minimales :
- Google Chrome ≥ 80  
- Mozilla Firefox ≥ 78  
- Microsoft Edge ≥ 80  
- Safari ≥ 13  
- Opera ≥ 67  
- iOS ≥ 13 / Android ≥ 10  

Ces versions garantissent :
- Support complet de Svelte 5 et du JavaScript ES2017+  
- Gestion fiable des requêtes CORS  
- Compatibilité avec les APIs externes  
- Rendu fluide et sécurisé sur desktop comme sur mobile  

---

### **Sources**
- [Svelte 5 Documentation – Migration Guide](https://svelte.dev/docs/svelte/v5-migration-guide)  
- [SitePoint – ES2017: What’s New](https://www.sitepoint.com/es2017-whats-new)  
- [Can I Use – CORS Browser Support](https://caniuse.com/cors)

---

# **Rôles de l’équipe**
- **Thomas** : Lead / Git Master / Frontend  
- **Michèle** : Scrum Master / Backend  
- **Dorian** : Lead Backend  
- **Vincent** : Product Owner / Frontend  
