# 🛒 ShopApp - Mini Boutique en Ligne (Angular)

Bienvenue dans le projet **ShopApp**, une application e-commerce moderne développée avec **Angular 17+** dans le cadre du TP N3 à l'ENS Meknès.

## 🚀 Objectifs du TP
Ce projet permet de mettre en pratique des concepts avancés d'Angular :
* **Signals** : Gestion d'état réactive (Cart items, total price).
* **Interceptors** : Gestion centralisée des requêtes HTTP et des erreurs.
* **Pipes Personnalisés** : Formatage des prix en MAD et manipulation de texte.

## 🛠️ Stack Technique
* **Framework :** Angular 17/18
* **Data Source :** Fake Store API
* **State Management :** Signals (`signal`, `computed`, `effect`)
* **Styling :** CSS / Bootstrap

## 📸 Aperçu de l'Application (Screenshots)
> **Note :** Pour afficher vos captures d'écran, remplacez les liens ci-dessous.

### 1. Liste des Produits
![Interface Boutique](https://via.placeholder.com/800x400?text=Ma+Capture+Home)

### 2. Gestion du Panier
![Panier View](https://via.placeholder.com/800x400?text=Ma+Capture+Cart)

## 📝 Rapport Technique
L'application utilise un **CartService** centralisé. Grâce aux `Signals`, chaque ajout au panier met à jour instantanément le compteur dans le `Header` et le prix total, sans avoir besoin de rafraîchir manuellement la vue. L'**Interceptor** log chaque requête vers l'API, facilitant ainsi le debugging.

---
**Module :** Développement Web  
**Enseignant :** Pr. ABDELLAOUI  
**Réalisé par :** LAMRANI YASSIR  
**Établissement :** ENS Meknès