# Implementation Plan & Progress Tracker

> **Project:** The Great Trek Lores (Trekking Community Platform)  
> **Target:** 100% Zero-Cost, Permanent Demo Portfolio MVP  
> **Last Updated:** 2026-11-24  
> **Current Status:** All 7 Phases Complete — 100% Zero-Cost Portfolio Ready  

---

## 1. Phase Progress Dashboard

| Phase | Description | Status | Progress | Notes |
| :--- | :--- | :---: | :---: | :--- |
| **Phase 1** | Foundation & Zero-Cost Scaffolding | ✅ Done | 100% | Backend (Java 17/Spring Boot), Frontend (React/Vite/Tailwind), Docker Compose, Health Check |
| **Phase 2** | Auth, Roles & Profile Management | ✅ Done | 100% | Tables 1–4, Spring Security + JWT filter, Profile CRUD with privacy, One-Click Demo Logins |
| **Phase 3** | Trip Groups & Trek Departures | ✅ Done | 100% | Tables 5–9, Companion groups, scheduled departures, date overlap matcher |
| **Phase 4** | Group–Organizer Matchmaking | ✅ Done | 100% | Table 10, Bidirectional connections, status flow (Pending, Accepted, Confirmed) |
| **Phase 5** | Dual-Room Chat & Real-Time WebSocket | ✅ Done | 100% | Tables 11–13, Isolated rooms, WebSocket STOMP, Dual-tab chat UI |
| **Phase 6** | Cloudinary Media & Moderation | ✅ Done | 100% | Tables 14–16, Media pipeline, notifications, reporting and admin moderation |
| **Phase 7** | Zero-Cost Deployment & Demo Polish | ✅ Done | 100% | Render, Neon, Vercel, 512MB JVM tuning, Pre-seeded DB, Portfolio docs |

---

## 2. Detailed Phase Breakdown & Tasks

### Phase 1: Foundation & Zero-Cost Scaffolding
- [x] Create project documentation (`README.md`, `IMPLEMENTATION_PLAN.md`, `API_SPECIFICATION.md`, `ARCHITECTURE_AND_SECURITY.md`).
- [x] Initialize repository structure (`/backend` and `/frontend`).
- [x] Setup Spring Boot backend with Maven (Temurin Java 17 LTS):
  - [x] Dependencies configured: `spring-boot-starter-webmvc`, `spring-boot-starter-data-jpa`, `spring-boot-starter-security`, `spring-boot-starter-validation`, `spring-boot-starter-websocket`, `postgresql`, `lombok`, `springdoc-openapi-starter-webmvc-ui`, `jjwt`.
  - [x] Configure `application.yml` with profiles (`local`, `prod`).
  - [x] Configure Swagger / OpenAPI UI at `/swagger-ui.html`.
  - [x] Add `/api/health` endpoint returning system status and profile.
- [x] Setup React frontend with Vite + TypeScript:
  - [x] Configure Tailwind CSS with custom palette.
  - [x] Set up Axios API client base with JWT interceptors.
  - [x] Health check status indicator integrated on landing page.
- [x] Setup Docker Compose for local PostgreSQL (`docker-compose.yml`, port 5432).
- [x] Environment template configured in `.env.example` with Neon.tech connection guidance.

---

### Phase 2: Authentication, Roles, Gateway & Dedicated Profiles
- [x] **Database Setup (Tables 1–6):**
  - [x] `users`: email, password hash, role (`USER`, `ORGANIZER`, `ADMIN`), status.
  - [x] `user_profiles`: display name, photo URL, cover photo URL, bio, trek level.
  - [x] `user_showcase_photos`: 5–6 curated summit & trail showcase photos (photo_url, caption, display_order).
  - [x] `user_instagram_posts`: linked Instagram reels / posts (post_url, caption, is_reel) for zero-cost story/reel sharing.
  - [x] `user_social_links`: platform, url, visibility (`PRIVATE`, `GROUP_MEMBERS`, `PUBLIC`).
  - [x] `user_trek_history`: trek lore logbook (trek_name, location, start/end dates, altitude_ft, highlight_photo_url, instagram_url, description).
- [x] **Backend Auth & Endpoints:**
  - [x] Spring Security configuration with `JwtAuthenticationFilter`.
  - [x] Endpoints: `/api/auth/register`, `/api/auth/login`, `/api/auth/me`.
  - [x] BCrypt password hashing.
  - [x] Profile CRUD endpoints (`/api/users/me/profile`, `/api/users/{userId}/profile`).
  - [x] Trek Lore logbook endpoints (`POST /api/users/me/trek-history`, `DELETE /api/users/me/trek-history/{trekId}`).
  - [x] Showcase photos endpoints (`POST /api/users/me/showcase-photos`, `DELETE /api/users/me/showcase-photos/{photoId}`).
  - [x] Instagram reels/posts endpoints (`POST /api/users/me/instagram-posts`, `DELETE /api/users/me/instagram-posts/{postId}`).
  - [x] Social links visibility enforcement on the backend.
- [x] **Frontend Architecture & Design Workflows:**
  - [x] **Visual Gateway Landing Portal (`GatewayLanding.tsx`):**
    - [x] Top header navigation: `[ 🔒 Admin ]`, `[ ⚡ Try Demo ]` (instant recruiter selector), `[ Sign In ]`, and `[ Sign Up ]`.
    - [x] Hero section: Atmospheric panoramic mountain visual with prominent CTAs (`[ Join as Trekker ]`, `[ Register as Agency ]`, `[ 1-Click Instant Demo ]`).
    - [x] Live Squads Ticker: Real-time ticker of forming companion squads with open slots.
    - [x] Top Trending Summits: Featured treks (Kedarkantha, Hampta Pass, Roopkund) with altitude, duration, starting price, and active squad counts.
    - [x] Real Community Mountain Lores: Conquered summits with 1 highlight photo, personal story, and direct Instagram reel links.
    - [x] Verified Partner Organizations: Clean prestige trust showcase for registered agencies (Himalayan Escapes, Alpine Nomad with IMF & HP Tourism license badges, star ratings, and contact details).
    - [x] Bottom Call to Action banner with instant registration and demo access.
  - [x] **Dedicated "My Mountain Lore" Page (`TrekkerLorePage.tsx`):**
    - [x] Primary home view upon trekker login.
    - [x] Mountain Cover Banner + Avatar with dynamic experience ring + Alpine stats.
    - [x] "Conquered Treks & Trail Lores" feed (1 highlight photo + story + linked Instagram reel per trek for zero cloud media costs).
    - [x] "Log New Trek Lore" modal dialog and delete controls.
    - [x] Curated 5–6 summit highlights strip.
  - [x] **Dedicated Organizer Business Page (`OrganizerBusinessPage.tsx`):**
    - [x] Primary home view upon agency login.
    - [x] IMF & Government verified agency badges, license registration, emergency contacts.
    - [x] Trust metrics bar: Rating, reviews, summits led, years operating.
    - [x] 4 Tabs: Active Packages & Departures, Certified Guide Team, Safety Fleet & 4-Season Tents, and Accreditations.
    - [x] Inquiries Inbox for reviewing formed companion group leads.
  - [x] **Universal Companion Discovery:** Clicking any companion avatar in group rosters inspects their full Mountain Lore portfolio.

---

### Phase 3: Trip Groups, Departures & Dedicated Organizer Profile Setup
- [x] **Database Setup (Tables 7–12):**
  - [x] `trip_groups`: destination, preferred dates, flexibility, status.
  - [x] `group_memberships`: group_id, user_id, role (`ADMIN`, `MEMBER`), status (`PENDING`, `ACCEPTED`, `REJECTED`).
  - [x] `organizers`: company name, logo, banner, tagline, location, license number, years in operation, summits, rating, verification status.
  - [x] `organizer_guides`: certified mountain guides & wilderness medics (name, role, certification, experience, photo).
  - [x] `organizer_gear_items`: equipment & fleet catalog (4-season tents, emergency oxygen, satellite SOS, crampons).
  - [x] `organizer_certifications`: government & alpine accreditations (IMF, ATOAI, NOLS, State Tourism).
  - [x] `trek_listings`: title, destination, difficulty, base price.
  - [x] `trek_departures`: listing_id, start/end dates, price, capacity, slots.
- [x] **Backend Workflows & Organizer Profile:**
  - [x] Trip Groups: Create, browse, search by destination & dates, update status.
  - [x] Join Request Flow: Submit join request, Group Admin review & approval/rejection.
  - [x] Organizer Public Profile: `GET /api/organizers/{organizerId}/public-profile` returning full agency credentials, verified badges, guide roster, fleet catalog, and active packages.
  - [x] Agency Fleet & Guides CRUD: Endpoints for adding/removing guides, equipment, and certifications (`POST/DELETE /api/organizers/me/guides`, `/gear`, `/certifications`).
  - [x] Scheduled Departures: Add departure date batches with capacity limits & pricing.
  - [x] Date Overlap Matcher Query: Filter treks and companion groups whose dates coincide.
- [x] **Frontend Group, Trek & Dedicated Organizer Profile UI:**
  - [x] Discovery Feed with tabs: Companion Groups vs Trek Packages.
  - [x] "My Agency" Dashboard & Editor in navigation for logged-in organizers.
  - [x] Dedicated `OrganizerProfileModal` featuring:
    - [x] Mountain agency expedition banner, logo crest, and Government/IMF verified badges.
    - [x] Trust metrics bar: Rating, Review count, Successful Summits, Years Operating, Safety rating.
    - [x] 4 Tabs: `EXPEDITIONS` (live packages), `GUIDE ROSTER` (certified guides), `GEAR & FLEET` (tested equipment), `CREDENTIALS` (accreditations & emergency phone/email).
    - [x] `EDIT AGENCY` tab for agency owners to update profile details and add new guides/gear directly.
  - [x] Universal Organizer Discovery: Clickable agency names across Trek Feed, Trek Details, and Group Connection rosters.

---

### Phase 4: Group–Organizer Matchmaking
- [x] **Database Setup (Table 10):**
  - [x] `group_organizer_connections`: group_id, organizer_id, initiated_by, status (`PENDING`, `ACCEPTED`, `REJECTED`, `CONFIRMED`, `CLOSED`).
- [x] **Backend Connection Logic:**
  - [x] Group-to-Organizer enquiry endpoint (`POST /api/connections/groups/{groupId}/enquire/{organizerId}`).
  - [x] Organizer-to-Group pitch endpoint (`POST /api/connections/organizers/{organizerId}/pitch/{groupId}`).
  - [x] State transition controls (Group admin & organizer verification for accept/confirm/reject).
  - [x] Confirming an organizer updates connection status to `CONFIRMED` without requiring payment gateways.
- [x] **Frontend Matchmaking UI:**
  - [x] "Enquire with Organizer" button on matching departure cards.
  - [x] Dedicated "Connections" tab inside Group Details showing current connection status and "Confirm Organizer" button.
  - [x] Organizer Inquiries & Connections inbox modal for organizers to review incoming enquiries and accept/reject pitches.

---

### Phase 5: Dual-Room Chat & Real-Time Messaging
- [x] **Database Setup (Tables 11–13):**
  - [x] `chat_rooms`: group_id, connection_id (nullable), room_type (`MAIN_GROUP`, `ORGANIZER_DISCUSSION`).
  - [x] `chat_participants`: room_id, user_id, role, status.
  - [x] `chat_messages`: room_id, sender_id, message_type, text, media_url.
- [x] **Backend Chat System:**
  - [x] Automatic room provisioning:
    - Auto-create `MAIN_GROUP` room when a trip group is created (trekkers only; organizers blocked).
    - Auto-create `ORGANIZER_DISCUSSION` room when a connection is `ACCEPTED`.
  - [x] Backend room authorization guard (enforced on every message read and write).
  - [x] REST endpoints: room list, message history, and fallback send.
  - [x] Spring WebSocket + STOMP integration (`/ws-chat` endpoint, `/topic/chat/rooms/{roomId}` broadcast).
- [x] **Frontend Chat UI:**
  - [x] Multi-room chat modal with room switcher (Companion Chat vs Organizer Discussion).
  - [x] Message thread stream with sender display names, roles (`GROUP_ADMIN`, `MEMBER`, `ORGANIZER`), and timestamps.
  - [x] Integrated "Open Group Chat" action inside Group Details modal.
  - [x] Auto-polling live sync for zero-spin-down reliability on free-tier hosting.

---

### Phase 6: Cloudinary Media Integration & Moderation
- [x] **Database Setup (Tables 14–16):**
  - [x] `notifications`: in-app alerts for join requests and connection updates.
  - [x] `reports`: user-reported profiles, groups, or messages.
  - [x] `admin_actions`: audit trail for admin interventions.
- [x] **Cloudinary Integration:**
  - [x] Cloudinary backend SDK integration with local/zero-cost demo fallback in `MediaService.java`.
  - [x] Image upload endpoint (`/api/media/upload`, `/api/media/upload-trekker-photo`) with file type and size validation.
  - [x] Save only generated URLs in PostgreSQL.
- [x] **Notifications & Moderation:**
  - [x] In-app notification delivery for join requests, approvals, and connection changes.
  - [x] Reporting dialog (`ReportModal.tsx`) on groups, organizers, and user profiles with `POST /api/reports`.
  - [x] Basic Admin moderation endpoints (`/api/admin/reports`, `/api/admin/reports/{id}/resolve`, `/api/admin/reports/{id}/dismiss`) to flag content and record audit actions.
  - [x] Frontend `NotificationDropdown.tsx` with live unread badge, mark read, and polling.

---

### Phase 7: Zero-Cost Deployment & Demo Polish
- [x] **Zero-Cost Deployment Optimization:**
  - [x] Multi-stage `Dockerfile` with memory optimization (`-XX:+UseSerialGC -Xmx256m -Xss512k -XX:MaxMetaspaceSize=128m`) for 512MB RAM free hosts.
  - [x] Infrastructure as Code Render Blueprint (`render.yaml`) connecting backend to serverless **Neon** PostgreSQL.
  - [x] Frontend SPA deployment configuration (`vercel.json`) with security headers.
  - [x] Production CORS and Hikari connection pool limits (max 5 connections) tuned for Neon serverless tier.
- [x] **Demo Polish (Portfolio-Ready):**
  - [x] Automated Database Seeder (`DataInitializer.java`):
    - Verified organizers (*Himalayan Escapes & Trails*, *Alpine Nomad Expeditions*) with full itineraries and departure batches.
    - Pre-seeded trip groups (*Kedarkantha Solo Trekkers Cohort*, *Hampta Pass Weekend Explorers*) with date-matched departures.
    - Dual-room chats seeded with realistic dialogues (Main Trekker group chat vs Organizer discussion room).
    - Pre-seeded in-app notifications.
    - Test accounts (`trekker@demo.com`, `companion@demo.com`, `organizer@demo.com`, `admin@demo.com` / password: `password123`).
  - [x] One-Click Demo Logins for instant recruiter testing (`Trekker`, `Organizer`, `Admin`).
  - [x] Comprehensive documentation update across `README.md`, `IMPLEMENTATION_PLAN.md`, `API_SPECIFICATION.md`, and `ARCHITECTURE_AND_SECURITY.md`.

---

## 3. Maintenance and Documentation Rule

> [!IMPORTANT]
> **Living Document Policy:**  
> As implementation proceeds, this document must be updated at each milestone:
> 1. Check off completed items `[x]`.
> 2. Update phase completion percentages and status badges in Section 1.
> 3. Document any architectural adjustments or schema modifications directly in the notes.
