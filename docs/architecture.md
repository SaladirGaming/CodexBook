# Architektur & Datenmodell

## Gesamtübersicht
- **Frontend (React + Tailwind)**: Single-Page-App mit Auth-Gate, Onboarding-Wizard, Dashboard, Rollen-spezifischen Bereichen (Admin/Moderator/User).
- **Supabase Backend**: Auth (E-Mail/Passwort, OAuth optional), PostgreSQL mit RLS, Realtime für Benachrichtigungen, Edge Functions für KI-Aufrufe und Push-Sender.
- **KI-Modul**: Edge Function `gift-suggestions` ruft externe KI-API auf und kombiniert Profil-Interessen, Beziehungstyp und Anlass mit heuristischen Regeln.
- **Benachrichtigungen**: Realtime Trigger + Web Push (via VAPID/FCM); Edge Function `notify` sendet Pushes bei Anfragen, Annahmen und neuen Vorschlägen.

## Datenbankentwurf (Supabase/PostgreSQL)
- `profiles` — Basisdaten & Interessen (JSONB-Interessen-Tags) pro Nutzer:in.
- `friend_requests` — Anfragen (sender_id, receiver_id, status=pending|accepted|rejected, message, timestamps).
- `friends` — Normierte Freundschaften (user_id, friend_id, created_at).
- `gift_suggestions` — KI-Vorschläge (friend_id, requester_id, occasion, suggestions JSONB, model_version, score, created_at).
- `notifications` — Persistierte Benachrichtigungen (user_id, type, payload, is_read, created_at).
- `roles` — Abbildung Supabase-UUID -> Rolle (admin|moderator|user); zusätzliche Claims im JWT via Edge Function (hook) setzen.

### Beispiel-Attribute
- `profiles`: id (uuid, PK, =auth.uid), display_name, avatar_url, bio, interests (jsonb array of tags), onboarding_completed (bool).
- `gift_suggestions`: suggestions: [{title, description, reason, price_hint?, link?}], provenance ("ai" | "rule-based"), request_context (occasion, budget, shared_interest_tags).

## Row Level Security (RLS) & Rollen
- RLS aktiviert auf allen Tabellen.
- Policies (Auswahl):
  - `profiles`: Nutzer:in darf eigene Zeile lesen/schreiben; Admin/Moderator können lesen (Admin auch schreiben für Korrekturen/Audits).
  - `friend_requests`: sender liest eigene; receiver liest Anfragen an sich; Admin/Moderator lesen alle.
  - `friends`: beide beteiligten Nutzer:innen lesen; Admin/Moderator lesen alle.
  - `gift_suggestions`: requester liest eigene erzeugten Vorschläge; Admin/Moderator lesen für Support.
  - `notifications`: user_id liest eigene; Admin/Moderator lesen alle.
- Edge Functions prüfen `role`-Claim im JWT; Admin-Only-Aktionen nur mit Claim.

## KI-Fluss (Edge Function `gift-suggestions`)
1. Validierung: Auth-Token prüfen, Rolle >= user.
2. Eingaben: `friend_id`, optional Anlass, Budget, Stichworte.
3. Daten holen: Profile + Interessen der befreundeten Person, gemeinsame Interessen, letzte Vorschläge.
4. Prompt bauen + KI-API aufrufen; Fallback: heuristische Regel-Liste (z.B. Mapping Hobby -> Geschenkideen).
5. Persistenz: Ergebnis in `gift_suggestions` speichern; ggf. Caching (idempotente Hashes pro Kontext).
6. Rückgabe: Liste von Vorschlägen inkl. Begründung + Score.

## Push-Benachrichtigungen
- Web Push Subscription-Keys pro Profil speichern.
- Trigger: neue Freundschaftsanfrage, Annahme, neue Geschenkideen.
- Realisierung: DB-Trigger -> Edge Function `notify` (HTTP) -> Push-Service (Web Push/FCM).

## Frontend-Flows
- **Onboarding**: Schrittweiser Wizard (Profil, Interessen, Push-Opt-In).
- **Freunde**: Suche per Name/E-Mail, Anfrage senden, Liste offener Anfragen, Akzeptieren/Ablehnen.
- **Empfehlungen**: Freund auswählen, Anlass/Budget angeben, KI-Ergebnis anzeigen, Speichern/Teilen.
- **Rollenbereiche**:
  - Admin: Nutzer- und Content-Übersicht, Rollenverwaltung, Audit-Logs.
  - Moderator: Meldungen und Inhalte prüfen (Anfragen/Nachrichten), Soft-Delete.

## UI-Leitlinien (hellblaues, modernes Design)
- Primärfarbe: `#4FA3FF`; Akzent: `#A7D8FF`; Hintergrund hell (`#F5FBFF`).
- Schaltflächen: klare Kontraste, große Touch-Ziele; Rounded Corners, leichte Schatten.
- Typografie: Sans-Serif (Inter/Roboto), großzügige Abstände, Karten für Listen (Freunde, Vorschläge).
- Responsiv: Mobile-first Layout, Kartenstack, Sticky Action Buttons für „Freund hinzufügen“ & „Vorschlag generieren“.

## Skalierung & Betrieb
- Supabase verwaltet Auth/DB/Realtime; horizontale Skalierung durch Verbindungspools.
- Edge Functions stateless; KI-API-Aufrufe mit Circuit Breaker/Retry & Rate Limit.
- Observability: Log-Forwarding (Edge Functions), DB-Monitoring, Frontend Sentry.
- Backup/DR: Automatische Supabase-Backups, Migrations/Seeds versioniert im Repo.
