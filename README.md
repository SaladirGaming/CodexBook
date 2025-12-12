# FriendsBook – KI-gestützte Freundebuch-App

Eine moderne Freundebuch-Anwendung, die es Nutzer:innen erlaubt, Freund:innen hinzuzufügen und personalisierte Geschenkideen anhand ihrer Interessen zu erhalten. Die App nutzt React + Vite im Frontend und ist für Supabase als Backend vorbereitet.

## Features
- Onboarding mit Profilfeldern (Name, E-Mail, Bio) und Interessen-Auswahl
- Freundschaftsverwaltung: Freund:in hinzufügen, Anfragenstatus aktualisieren
- KI-gestützte Geschenkideen (regelbasierter Fallback) je Freund:innen-Interessen
- Rollenansichten: Nutzer:in, Moderator:in (blockierte Einträge), Admin (Kennzahlen)
- Benachrichtigungs-Feed für Anfragen und Profiländerungen

## Tech-Stack
- **Frontend:** React 18, TypeScript, Vite
- **Backend (geplant):** Supabase (Auth, PostgreSQL, Realtime)
- **KI-Modul:** Client-seitiger Generator als Fallback; Anbindung an Supabase Edge Functions/LLM-API vorgesehen

## Lokales Setup
1. Abhängigkeiten installieren (Internet nötig):
   ```bash
   npm install
   ```
2. Vite-Dev-Server starten:
   ```bash
   npm run dev
   ```
3. Supabase optional aktivieren, indem du `.env` mit `VITE_SUPABASE_URL` und `VITE_SUPABASE_ANON_KEY` füllst.

> Hinweis: In Offline-Umgebungen läuft die App komplett mit Mock-Daten und dem eingebauten KI-Fallback.

## Struktur
```
src/
  components/   UI-Bausteine (Onboarding, Freunde, Rollenansichten)
  lib/          Supabase-Client (optional)
  services/     KI-Fallback & Mock-Daten
  styles.css    Helles, hellblaues UI-Theme
```

## Nächste Ausbaustufen
- Supabase-Tables (profiles, friendships, interests, suggestions) anlegen und an `supabaseClient` anbinden
- Push-Benachrichtigungen via Supabase Realtime oder Web Push
- Edge Function für echte KI-Geschenkvorschläge integrieren
