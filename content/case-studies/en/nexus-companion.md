---
title: "Nexus Companion"
description: "The remote control for my digital presence. A production-grade Flutter app combining real-time analytics, biometric security, and remote infrastructure management."
date: "2026-01-18"
image: "/assets/images/projects/nexus-cover.png"
tech: ["Flutter", "Supabase", "Firebase FCM", "GetX", "Dart Analysis"]
---

## The Concept

A static portfolio is passive. **Nexus Companion** transforms my digital presence into an active, managed ecosystem. It serves as a secure, mobile "Command Center" that allows me to monitor traffic, engage with leads, and control critical infrastructure settings (like maintenance mode or theme toggles) from anywhere in the world.

This wasn't just about displaying data; it was about building a **reactive bridge** between a Nuxt.js frontend and a Flutter mobile experience.

## Technical Architecture

The application is built on a clean, module-based architecture using **GetX** for dependency injection and state management. This ensures a strict separation of concerns between the UI (Views), Business Logic (Controllers), and Data Access (Services).

![Nexus Companion Dashboard](/assets/images/projects/nexus-mockup-iphone-17.png)

### 1. The Real-Time Data Layer
Instead of polling endpoints, the app leverages **Supabase Realtime** to maintain a persistent WebSocket connection. 

I implemented a robust subscription service in `SupabaseService.dart` that listens for PostgreSQL changes. For instance, when a visitor lands on the website:
1. The Nuxt.js app writes to the `site_visits` table.
2. Supabase emits a `PostgresChangeEvent.insert` event.
3. The mobile app receives this payload instantly via the `subscribeToVisits` stream.
4. The `DashboardController` triggers a reactive UI update without a manual refresh.

```dart
// Real-time listener pattern used in the app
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

### 2. Client-Side Analytics Engine
To keep the backend lightweight, raw logs are processed client-side within the `AnalyticsController`. 

The challenge was calculating **"Unique Visitors"** accurately without complex backend queries. I implemented a solution that fetches daily `ip_address` logs and utilizes Dart's `Set` data structure for efficient O(n) deduplication.

Furthermore, the app parses metadata JSON fields to extract and categorize traffic sources (e.g., aggregating `github.com` and `api.github.com` into a single "GitHub" source metrics), providing actionable insights on where traffic originates.

### 3. Biometric Security & RLS
Since this app controls public visibility, security was paramount.
*   **Frontend:** I integrated `local_auth` to enforce Biometric (FaceID/Fingerprint) verification before allowing critical actions like toggling **Maintenance Mode** or accessing the Admin panel.
*   **Backend:** Row Level Security (RLS) policies on Supabase ensure that even if the API keys were exposed, write access to the `settings` table is restricted to authenticated admin users only.

### 4. The "System Failure" Aesthetic
When Maintenance Mode is triggered, it's not just a boolean flip. The app creates an immersive experience for the administrator.

I utilized `flutter_animate` and custom shaders to build the `MaintenanceModeView`. It features:
*   A custom `GlitchText` widget that randomly offsets pixel data to simulate signal corruption.
*   A pulsating "Hazard" animation that syncs with the haptic feedback engine.
*   A seamless transition from the Dashboard using `PageTransitionSwitcher`, ensuring the UI reflects the urgency of the system state.

## Feature Spotlight

### Smart Inbox
The Inbox module isn't just a list. It acts as a triage center.
*   **Auto-Archive:** The `InboxController` automatically flags messages older than 48 hours as "Read" to prevent dashboard clutter.
*   **Direct Reply:** Tapping a lead parses the `mailto:` scheme with pre-filled subjects and body content, launching the native email client for zero-friction responses.

### Remote Theme Sync
A fun but complex feature. Toggling the theme in the mobile app updates the `website_theme` column in the database. The Nuxt.js frontend listens to this specific column change and hot-swaps the CSS variables in real-time, allowing me to "turn off the lights" on my website directly from my phone.

## Conclusion

Nexus Companion demonstrates that a portfolio doesn't have to be a static document. By combining the real-time capabilities of Supabase with the reactive performance of Flutter, I've created a living system that puts control back in the hands of the developer.