---
title: "Koala Finance - Gestion Financière Personnelle"
description: "Application mobile de gestion financière avec apprentissage automatique sur l'appareil pour des insights intelligents."
date: "2024-11-10"
heroImage: "/assets/images/projects/koala-hero.png"
stats:
  - label: "Plateforme"
    value: "Android"
  - label: "Architecture"
    value: "Clean Architecture"
  - label: "Fonctionnalité Phare"
    value: "ML On-Device"
---

# Finances Intelligentes

Koala Finance n'est pas qu'une autre application de suivi de budget. Elle utilise l'apprentissage automatique sur l'appareil pour prédire vos dépenses et vous avertir avant que vous ne dépassiez votre budget.

## Pourquoi On-Device ML?

La confidentialité d'abord. Vos données financières ne quittent jamais votre téléphone. Le modèle ML s'exécute localement, analysant vos habitudes de dépenses sans jamais envoyer de données vers un serveur.

**Tech Stack:** Flutter, Python, TensorFlow Lite, SQLite, Riverpod

## Architecture

J'ai utilisé **Clean Architecture** pour séparer la logique métier de l'UI. Cela rend le code testable, maintenable et évolutif.

### Couches:
1. **Data Layer** - Repository pattern avec SQLite
2. **Domain Layer** - Use cases et entités métier
3. **Presentation Layer** - Riverpod pour la gestion d'état

## Fonctionnalités

- Catégorisation automatique des transactions
- Prédictions budgétaires alimentées par ML
- Rapports visuels et graphiques
- Mode 100% hors ligne
