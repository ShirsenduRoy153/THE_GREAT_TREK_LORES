# API & WebSocket Specification

> **Base URL:** `/api`  
> **Auth Header:** `Authorization: Bearer <JWT_TOKEN>`  
> **Version:** 1.0 (MVP)

---

## 1. Authentication & Profiles Module (`auth` & `user`)

### `POST /api/auth/register`
Register a new user account.
* **Access:** Public
* **Request Body:**
```json
{
  "email": "trekker@example.com",
  "password": "SecurePassword123!",
  "role": "USER",
  "displayName": "Alex Rivers"
}
```
* **Response (201 Created):**
```json
{
  "userId": "uuid-here",
  "email": "trekker@example.com",
  "role": "USER",
  "token": "jwt.token.string"
}
```

### `POST /api/auth/login`
Authenticate existing user.
* **Access:** Public
* **Request Body:**
```json
{
  "email": "trekker@example.com",
  "password": "SecurePassword123!"
}
```
* **Response (200 OK):**
```json
{
  "token": "jwt.token.string",
  "userId": "uuid-here",
  "role": "USER",
  "displayName": "Alex Rivers"
}
```

### `GET /api/users/{userId}/profile`
Fetch public profile of a trekker.
* **Access:** Authenticated
* **Response (200 OK):**
```json
{
  "userId": "uuid-here",
  "displayName": "Alex Rivers",
  "profilePhotoUrl": "https://res.cloudinary.com/.../avatar.jpg",
  "coverPhotoUrl": "https://images.unsplash.com/.../mountain-cover.jpg",
  "location": "Bengaluru, India",
  "occupation": "Software Engineer",
  "bio": "Avid Himalayan trekker.",
  "trekkingExperienceLevel": "INTERMEDIATE",
  "socialLinks": [
    { "platform": "INSTAGRAM", "url": "https://instagram.com/alex" },
    { "platform": "WHATSAPP", "url": "+919876543210" }
  ],
  "showcasePhotos": [
    {
      "id": "uuid-photo-1",
      "photoUrl": "https://images.unsplash.com/.../summit.jpg",
      "caption": "Kedarkantha Summit at 12,500ft",
      "displayOrder": 0
    }
  ],
  "instagramPosts": [
    {
      "id": "uuid-post-1",
      "postUrl": "https://www.instagram.com/reel/Cx9AbCdEfGh/",
      "caption": "Summit ridge snow blizzard push! ❄️🏔️",
      "isReel": true
    }
  ],
  "trekHistory": [
    {
      "id": "uuid-trek-1",
      "trekName": "Kedarkantha Winter Peak",
      "location": "Sankri, Uttarakhand",
      "startDate": "2024-12-10",
      "endDate": "2024-12-15",
      "altitudeFt": 12500,
      "highlightPhotoUrl": "https://images.unsplash.com/.../summit.jpg",
      "instagramUrl": "https://www.instagram.com/reel/C8qY12345/",
      "description": "Summited in knee-deep snow at sunrise. 360 view of Swargarohini."
    }
  ]
}
```
*(Note: WhatsApp link is only included if requester is an approved group companion of this user).*

### `PUT /api/users/me/profile`
Update own profile details (displayName, profilePhotoUrl, coverPhotoUrl, location, occupation, bio, trekkingExperienceLevel).
* **Access:** Authenticated (Self)

### `POST /api/users/me/trek-history`
Log a conquered mountain trek lore (1 highlight photo + story + linked Instagram reel).
* **Access:** Authenticated (Self)
* **Request Body:**
```json
{
  "trekName": "Hampta Pass & Chandratal Crossover",
  "location": "Manali / Spiti, Himachal Pradesh",
  "startDate": "2023-07-12",
  "endDate": "2023-07-17",
  "altitudeFt": 14100,
  "highlightPhotoUrl": "https://images.unsplash.com/.../lake.jpg",
  "instagramUrl": "https://www.instagram.com/reel/Cx9AbCdEfGh/",
  "description": "Dramatic crossover from green Kullu valleys to barren lunar Spiti."
}
```
* **Response (201 Created):** `TrekHistoryDto`

### `DELETE /api/users/me/trek-history/{trekId}`
Delete a logged trek lore entry.
* **Access:** Authenticated (Self)
* **Response (200 OK)`

### `POST /api/users/me/showcase-photos`
Add a curated summit/trail showcase photo (enforces max 6 limit).
* **Access:** Authenticated (Self)
* **Request Body:**
```json
{
  "photoUrl": "https://images.unsplash.com/.../ridge.jpg",
  "caption": "Traversing the Rohtang Ridge",
  "displayOrder": 1
}
```
* **Response (200 OK):** `ShowcasePhotoDto`

### `DELETE /api/users/me/showcase-photos/{photoId}`
Delete a showcase photo.
* **Access:** Authenticated (Self)
* **Response (204 No Content)**

### `POST /api/users/me/instagram-posts`
Link an Instagram reel or post to display in the profile stories/reels feed without server storage burden.
* **Access:** Authenticated (Self)
* **Request Body:**
```json
{
  "postUrl": "https://www.instagram.com/reel/Cx9AbCdEfGh/",
  "caption": "Summit ridge push! ❄️🏔️"
}
```
* **Response (200 OK):** `InstagramPostDto`

### `DELETE /api/users/me/instagram-posts/{postId}`
Remove a linked Instagram post/reel.
* **Access:** Authenticated (Self)
* **Response (204 No Content)`

---

## 2. Trip Groups Module (`group`)

### `POST /api/groups`
Create a new companion trip group.
* **Access:** Authenticated (`USER`)
* **Request Body:**
```json
{
  "name": "Kedarkantha Winter Summit 2026",
  "destination": "Kedarkantha",
  "description": "Looking for 4 more passionate trekkers to share tents and guide costs.",
  "preferredStartDate": "2026-12-20",
  "preferredEndDate": "2026-12-25",
  "datesFlexible": true,
  "maxMembers": 6
}
```
* **Response (201 Created):** Group created; creator automatically added as `ADMIN`; `MAIN_GROUP` chat room provisioned automatically.

### `GET /api/groups`
Search and filter trip groups.
* **Access:** Public / Authenticated
* **Query Params:** `destination`, `startDate`, `endDate`, `status` (`OPEN`), `page`, `size`.

### `POST /api/groups/{groupId}/join-requests`
Submit a request to join a group.
* **Access:** Authenticated (`USER`)
* **Response (201 Created):** Creates membership with status `PENDING`.

### `PATCH /api/groups/{groupId}/memberships/{membershipId}`
Approve or reject a member request.
* **Access:** Group Admin only
* **Request Body:**
```json
{
  "status": "ACCEPTED"
}
```
*(Accepted members automatically gain read/write access to the group's `MAIN_GROUP` chat).*

---

## 3. Organizers & Treks Module (`organizer` & `trek`)

### `POST /api/organizers`
Create or update an organizer/agency profile.
* **Access:** Authenticated (`ORGANIZER`)
* **Request Body:**
```json
{
  "organizerName": "Himalayan Escapes & Trails",
  "tagline": "IMF Recognized Himalayan Expedition Leaders & Safety Pioneers",
  "description": "Premier certified trekking agency with 12+ years of guiding through Garhwal.",
  "location": "Dehradun, Uttarakhand",
  "websiteUrl": "https://himalayanescapes.example.com",
  "contactPhone": "+91 98765 43219",
  "contactEmail": "contact@himalayanescapes.example.com",
  "licenseNumber": "UK-TOURISM-EXP-2016-9812",
  "bannerUrl": "https://images.unsplash.com/.../banner.jpg",
  "logoUrl": "https://images.unsplash.com/.../logo.jpg",
  "yearsInOperation": 12,
  "successfulSummits": 540
}
```

### `GET /api/organizers/{organizerId}/public-profile`
Fetch full public profile of a verified mountain agency (includes guide roster, fleet catalog, certifications, and active packages).
* **Access:** Public / Authenticated
* **Response (200 OK):**
```json
{
  "id": "uuid-here",
  "organizerName": "Himalayan Escapes & Trails",
  "tagline": "IMF Recognized Himalayan Expedition Leaders & Safety Pioneers",
  "location": "Dehradun, Uttarakhand",
  "rating": 4.95,
  "reviewCount": 218,
  "yearsInOperation": 12,
  "successfulSummits": 540,
  "verificationStatus": "VERIFIED",
  "guides": [
    {
      "id": "uuid-guide-1",
      "name": "Tenzing Negi",
      "roleTitle": "Chief Expedition Leader",
      "certificationDetails": "Advance Mountaineering Course (NIM)",
      "experienceYears": 14,
      "photoUrl": "https://images.unsplash.com/.../guide.jpg"
    }
  ],
  "gearItems": [
    {
      "id": "uuid-gear-1",
      "gearName": "The North Face Mountain 25 (4-Season Expedition Tents)",
      "category": "SHELTER",
      "description": "Sub-zero snow rated double-wall geodesic tents",
      "isIncluded": true
    }
  ],
  "certifications": [
    {
      "id": "uuid-cert-1",
      "name": "Indian Mountaineering Foundation (IMF) Recognized",
      "issuingBody": "IMF New Delhi",
      "issuedYear": 2016
    }
  ],
  "activeTreks": [...]
}
```

### `POST /api/organizers/me/guides`
Add a certified guide to the organizer's team roster.
* **Access:** Authenticated (`ORGANIZER` self)

### `DELETE /api/organizers/me/guides/{guideId}`
Remove a guide from the organizer roster.
* **Access:** Authenticated (`ORGANIZER` self)

### `POST /api/organizers/me/gear`
Add expedition equipment or safety hardware to the fleet inventory.
* **Access:** Authenticated (`ORGANIZER` self)

### `DELETE /api/organizers/me/gear/{gearId}`
Remove an equipment item.
* **Access:** Authenticated (`ORGANIZER` self)

### `POST /api/organizers/me/certifications`
Add a license or accreditation badge.
* **Access:** Authenticated (`ORGANIZER` self)

### `DELETE /api/organizers/me/certifications/{certId}`
Delete a certification badge.
* **Access:** Authenticated (`ORGANIZER` self)

### `POST /api/organizers/{organizerId}/treks`
Publish a new trek listing.
* **Access:** Organizer Owner
* **Request Body:**
```json
{
  "title": "Kedarkantha Peak Trek",
  "destination": "Kedarkantha",
  "difficulty": "EASY_MODERATE",
  "durationDays": 6,
  "startingPrice": 8500.00,
  "coverImageUrl": "https://res.cloudinary.com/.../kedarkantha.jpg"
}
```

### `POST /api/treks/{trekListingId}/departures`
Add a scheduled departure batch under a trek listing.
* **Access:** Organizer Owner
* **Request Body:**
```json
{
  "startDate": "2026-12-18",
  "endDate": "2026-12-24",
  "price": 8500.00,
  "capacity": 15,
  "availableSlots": 15
}
```

### `GET /api/treks/matching-departures`
Find departures that overlap with a group's dates.
* **Query Params:** `groupId`
* **Filter Rule:** `group_start_date <= departure_end_date AND group_end_date >= departure_start_date`

---

## 4. Group–Organizer Connections Module (`connection`)

### `POST /api/groups/{groupId}/connections`
Group Admin initiates connection enquiry to an Organizer.
* **Access:** Group Admin

### `POST /api/organizers/{organizerId}/connections`
Organizer pitches package to an open Trip Group.
* **Access:** Organizer Owner

### `PATCH /api/connections/{connectionId}/status`
Update connection state.
* **Request Body:**
```json
{
  "status": "ACCEPTED"
}
```
* **State Transitions:**
  - `PENDING` $\rightarrow$ `ACCEPTED` (Auto-creates an `ORGANIZER_DISCUSSION` chat room).
  - `PENDING` $\rightarrow$ `REJECTED`.
  - `ACCEPTED` $\rightarrow$ `CONFIRMED` (Marks group planning finalized with this organizer; keeps same chat room).
  - Any $\rightarrow$ `CLOSED`.

---

## 5. Chat & WebSocket Module (`chat`)

### REST Endpoints

#### `GET /api/chat/rooms`
List all accessible chat rooms for current user (Main group chats + Organizer discussion rooms).
* **Access:** Authenticated

#### `GET /api/chat/rooms/{roomId}/messages`
Fetch paginated message history.
* **Access:** Authorized Room Participants only
* **Query Params:** `page`, `size` (default: 30)

---

### WebSocket (STOMP over WebSocket)

* **Connection Endpoint:** `/ws-chat` (Supports SockJS fallback)
* **STOMP Broker Prefixes:**
  - Inbound application messages: `/app`
  - Outbound message subscriptions: `/topic`
  - User-specific queues: `/user/queue`

#### 1. Subscribe to Room Messages
* **Destination:** `/topic/chat/rooms/{roomId}`
* **Payload received:**
```json
{
  "id": "message-uuid",
  "roomId": "room-uuid",
  "senderUserId": "user-uuid",
  "senderName": "Alex Rivers",
  "messageType": "TEXT",
  "messageText": "What time are we meeting at Dehradun station?",
  "mediaUrl": null,
  "createdAt": "2026-11-22T10:30:00Z"
}
```

#### 2. Send Message
* **Destination:** `/app/chat.sendMessage`
* **Payload sent:**
```json
{
  "roomId": "room-uuid",
  "messageType": "TEXT",
  "messageText": "What time are we meeting at Dehradun station?",
  "mediaUrl": null
}
```
* **Security Validation:** Backend intercepts message, verifies sender is an active participant in `roomId`, writes to PostgreSQL, and broadcasts to `/topic/chat/rooms/{roomId}`.

---

## 6. Media & Moderation Module (`media` & `admin`)

### `POST /api/media/upload`
Upload an image to Cloudinary via backend proxy.
* **Access:** Authenticated
* **Content-Type:** `multipart/form-data`
* **Form Field:** `file` (Max 5MB; image/jpeg, image/png, image/webp)
* **Response (200 OK):**
```json
{
  "url": "https://res.cloudinary.com/demo/image/upload/v12345/sample.jpg"
}
```

### `POST /api/reports`
Submit an abuse or spam report.
* **Request Body:**
```json
{
  "targetType": "USER",
  "targetId": "uuid-here",
  "reason": "Harassment in chat",
  "details": "User was sharing unsolicited promotional links."
}
```

### `GET /api/notifications`
Fetch all in-app notifications for the authenticated user.
* **Access:** Authenticated

### `PATCH /api/notifications/{id}/read`
Mark a single notification as read.
* **Access:** Authenticated (Recipient only)

### `PATCH /api/notifications/read-all`
Mark all notifications for the authenticated user as read.
* **Access:** Authenticated

### `GET /api/admin/reports`
List open reports for platform moderation.
* **Access:** `ADMIN` role only.

### `PATCH /api/admin/reports/{id}/resolve`
Resolve a reported issue and record admin action.
* **Access:** `ADMIN` role only.

### `PATCH /api/admin/reports/{id}/dismiss`
Dismiss a false report.
* **Access:** `ADMIN` role only.
