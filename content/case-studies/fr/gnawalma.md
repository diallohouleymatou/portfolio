---
title: "Gnawalma - Gestion d'Atelier de Couture"
description: "Une application mobile robuste, offline-first pour la gestion des opérations d'atelier de couture, des commandes et de l'inventaire."
date: "2025-08-20"
heroImage: "/assets/images/projects/gnawalma-hero.png"
stats:
  - label: "Plateforme"
    value: "iOS & Android"
  - label: "Architecture"
    value: "Offline-First"
  - label: "Utilisateurs"
    value: "50+"
---

# Digitaliser l'Atelier

Les ateliers de couture au Sénégal sont des environnements occupés et chaotiques. Le suivi des commandes sur papier entraîne des erreurs, des mesures perdues et des clients mécontents. Gnawalma résout ce problème en apportant une gestion de niveau industriel à l'atelier.

## Le Défi "Offline-First"

La connectivité Internet n'est pas garantie dans tous les ateliers. L'application devait fonctionner parfaitement sans connexion et se synchroniser de manière transparente une fois reconnectée.

## La Stack Technique

**Tech Stack:** Flutter, Dart, NestJS, Firebase, Hive DB

J'ai construit Gnawalma en utilisant **Flutter** pour ses performances multi-plateformes. Pour le backend, j'ai utilisé **NestJS** et **Firebase**. La capacité critique "Offline-First" est alimentée par une stratégie de synchronisation de base de données locale.

## Modules Clés

### 1. Suivi des Commandes
De la prise de mesures à la livraison, chaque étape est suivie. Les mises à jour de statut (En attente, Coupe, Couture, Prêt) tiennent tout le monde informé.

### 2. Gestion des Stocks
Suit le stock de tissu et les accessoires (boutons, fermetures éclair) pour éviter les pénuries lors des cycles de production critiques.

### 3. CRM Client
Stocke les mesures détaillées et l'historique de chaque client, permettant un service personnalisé et des recommandes plus rapides.
