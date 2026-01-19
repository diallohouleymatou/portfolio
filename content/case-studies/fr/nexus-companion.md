---
title: "Nexus Companion"
description: "La tour de contrôle de ma présence numérique. Une application Flutter de production combinant analytics temps réel, sécurité biométrique et gestion d'infrastructure à distance."
date: "2026-01-18"
image: "/assets/images/projects/nexus-cover.png"
tech: ["Flutter", "Supabase", "Firebase FCM", "GetX", "Dart Analysis"]
---

## Le Concept

Un portfolio statique est passif. **Nexus Companion** transforme ma présence numérique en un écosystème géré et actif. Il sert de "Centre de Commandement" mobile sécurisé qui me permet de surveiller le trafic, d'interagir avec les prospects et de contrôler les paramètres critiques de l'infrastructure (comme le mode maintenance ou les thèmes) depuis n'importe où.

Il ne s'agissait pas simplement d'afficher des données, mais de construire un **pont réactif** entre un frontend Nuxt.js et une expérience mobile Flutter.

## Architecture Technique

L'application repose sur une architecture propre basée sur des modules, utilisant **GetX** pour l'injection de dépendances et la gestion d'état. Cela garantit une séparation stricte des préoccupations entre l'interface utilisateur (Vues), la logique métier (Contrôleurs) et l'accès aux données (Services).

![Nexus Companion Dashboard](/assets/images/projects/nexus-mockup-iphone-17.png)

### 1. La Couche de Données Temps Réel
Au lieu d'interroger des endpoints (polling), l'application exploite **Supabase Realtime** pour maintenir une connexion WebSocket persistante.

J'ai implémenté un service d'abonnement robuste dans `SupabaseService.dart` qui écoute les changements PostgreSQL. Par exemple, lorsqu'un visiteur arrive sur le site :
1. L'application Nuxt.js écrit dans la table `site_visits`.
2. Supabase émet un événement `PostgresChangeEvent.insert`.
3. L'application mobile reçoit cette payload instantanément via le flux `subscribeToVisits`.
4. Le `DashboardController` déclenche une mise à jour réactive de l'interface sans rafraîchissement manuel.

```dart
// Pattern d'écoute temps réel utilisé dans l'app
void subscribeToLeads(Function(Map<String, dynamic>) onNewLead) {
  _client.channel('public:leads')
      .onPostgresChanges(
        event: PostgresChangeEvent.insert,
        schema: 'public',
        table: 'leads',
        callback: (payload) => onNewLead(payload.newRecord),
      )
      .subscribe();
}
```

### 2. Moteur d'Analytics Côté Client
Pour garder le backend léger, les logs bruts sont traités côté client au sein de l'`AnalyticsController`.

Le défi était de calculer les **"Visiteurs Uniques"** avec précision sans requêtes backend complexes. J'ai implémenté une solution qui récupère les logs quotidiens d'`ip_address` et utilise la structure de données `Set` de Dart pour une déduplication efficace en O(n).

De plus, l'application analyse les champs JSON de métadonnées pour extraire et catégoriser les sources de trafic (par exemple, agréger `github.com` et `api.github.com` en une seule métrique "GitHub"), fournissant des informations exploitables sur l'origine du trafic.

### 3. Sécurité Biométrique & RLS
Puisque cette application contrôle la visibilité publique, la sécurité était primordiale.
*   **Frontend :** J'ai intégré `local_auth` pour imposer une vérification biométrique (FaceID/Empreinte) avant d'autoriser des actions critiques comme l'activation du **Mode Maintenance** ou l'accès au panneau Admin.
*   **Backend :** Les politiques Row Level Security (RLS) sur Supabase garantissent que même si les clés API étaient exposées, l'accès en écriture à la table `settings` est restreint aux seuls administrateurs authentifiés.

### 4. L'Esthétique "Défaillance Système"
Lorsque le Mode Maintenance est déclenché, ce n'est pas juste une bascule booléenne. L'application crée une expérience immersive pour l'administrateur.

J'ai utilisé `flutter_animate` et des shaders personnalisés pour construire la `MaintenanceModeView`. Elle comprend :
*   Un widget `GlitchText` personnalisé qui décale aléatoirement les données de pixels pour simuler une corruption du signal.
*   Une animation de "Danger" pulsante synchronisée avec le moteur de retour haptique.
*   Une transition fluide depuis le Tableau de bord utilisant `PageTransitionSwitcher`, assurant que l'UI reflète l'urgence de l'état du système.

## Focus Fonctionnalités

### Inbox Intelligente
Le module Messagerie n'est pas qu'une liste. Il agit comme un centre de triage.
*   **Auto-Archivage :** L'`InboxController` marque automatiquement comme "Lus" les messages de plus de 48 heures pour éviter l'encombrement.
*   **Réponse Directe :** Appuyer sur un message parse le schéma `mailto:` avec des sujets et un corps pré-remplis, lançant le client email natif pour une réponse sans friction.

### Sync de Thème à Distance
Une fonctionnalité complexe mais ludique. Changer le thème dans l'application mobile met à jour la colonne `website_theme` dans la base de données. Le frontend Nuxt.js écoute ce changement spécifique et échange à chaud les variables CSS en temps réel, me permettant d'"éteindre la lumière" sur mon site web directement depuis mon téléphone.

## Conclusion

Nexus Companion démontre qu'un portfolio ne doit pas être un document statique. En combinant les capacités temps réel de Supabase avec la performance réactive de Flutter, j'ai créé un système vivant qui remet le contrôle entre les mains du développeur.