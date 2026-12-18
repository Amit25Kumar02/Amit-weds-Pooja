# Haryanvi Wedding Invitation Website (Var Paksh)

A production-ready, mobile-first Haryanvi arranged marriage digital wedding invitation published by the **Groom's Family (Var Paksh)**. Designed with a single shareable link for all guests—no backend, no database, no login, and no environment keys required.

## Tech Stack
- **Next.js (App Router)** + **TypeScript**
- **Tailwind CSS** + CSS Variable Theme Presets
- **Framer Motion** (smooth scroll reveals, envelope opening, countdown transitions)
- **Google Fonts** (`next/font/google`): Great Vibes, Cinzel Decorative, Cormorant Garamond, Poppins, Tiro Devanagari Hindi
- **Custom 3-Way i18n**: Hindi (Devanagari) / English / Haryanvi-flavoured Hinglish, persisted in `localStorage`
- **100% Inline SVG Cultural Artwork**: Shri Ganesh, Mandala, Paisley/Kairi, Phulkari embroidery borders, Sanjhi motifs, Kurukshetra Krishna-Arjun chariot, Dhol, Ghodi, Thali, Matka, Charpai, Safa/Pagri, Diya, Kalash, Shehnai, Marigold Toran, and Wheat/Sarson fields.

---

## Setup & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Kaise Customize Karein (`src/config/wedding.ts`)

Every name, date, venue, event, and feature toggle lives in **one file**: `src/config/wedding.ts`.

### 1. Basic Details & Theme
- `groomName`: Dulha ka naam (e.g. `"Amit Kumar"`)
- `brideName`: Dulhan ka naam (e.g. `"Priya Sharma"`)
- `weddingDate`: Main wedding date in `"YYYY-MM-DD"` format (e.g. `"2026-12-15"`), or `null` if not finalized yet. When `null`, the countdown and OG image automatically display *"Tarikh jald hi ghoshit ki jayegi"*.
- `themePreset`: Choose one of 5 built-in presets:
  - `"maroon-gold"` (Default Royal Maroon + Gold + Cream)
  - `"phulkari"` (Rani Pink + Mustard Yellow + Parrot Green + Gold)
  - `"sarson-field"` (Deep Green + Mustard Yellow + Cream)
  - `"rajasthani-palace"` (Deep Forest Green + Gold)
  - `"soft-peach"` (Soft Peach + Rose + Gold)
- `hashtag`: Wedding hashtag (e.g. `"#AmitWedsPriya"`)
- `countdownTarget`: `"bhojan"` (default) | `"baraat"` | `"firstEvent"`
- `whatsappConfirmNumber`: Country code + digits without `+` (e.g. `"919876543210"`). Set to `null` to hide the Confirm section.

### 2. Shlok (`shlok`)
- `sanskrit`: Shlok in Devanagari
- `transliteration`: Romanized transliteration
- `meaning`: `{ hi, en, hinglish }`

### 3. Family Details (`varPaksh` & `vadhuPaksh`)
Both sides support:
- `familyName`, `gotra` (optional), `gaon` (optional village/city)
- `father`, `mother`, `dadaDadi`, `nanaNani`, `tauTayi`, `chachaChachi`, `mamaMami`, `fufaBua`, `jijaJiji`, `siblings`
- Any field set to `null` or `""` is hidden automatically.

### 4. Venues (`groomHome` & `brideVenue`)
- `groomHome`: Used for **Din ka Bhojan** and **Baraat Nikasi** (`venueName`, `address`, `city`, `landmark`, `mapsLink`, `embedMapUrl`, `parkingNote`).
- `brideVenue`: Used for **Milni**, **Jaimala**, **Pheras**, and **Vidai**.
- If a venue is incomplete or `mapsLink` is `null`, the Maps button and embedded map stay hidden and *"Venue Coming Soon"* is shown.

### 5. Events (`events` array)
Each event object includes:
- `id`, `name` (`hi`, `en`, `hinglish`), `subtitle` (`hi`, `en`, `hinglish`)
- `date`: `"YYYY-MM-DD"` or `null`
- `startTime` / `endTime`: 24-hour format `"HH:MM"` (e.g. `"12:00"`, `"20:00"`) or `null`
- `endsNextDay`: Set `true` for late-night Pheras or next-morning Vidai (handled in Calendar `.ics` & Google Calendar links)
- `timeOfDay`: `"day"` | `"evening"` | `"night"`
- `locationRef`: `"groomHome"` | `"brideVenue"`
- `hostSide`: `"var"` | `"vadhu"`
- `isMainDay`: `true` for main wedding day events shown in **"Aaj ka Karyakram"**
- `enabled`: `true` / `false` to show or hide any ritual

### 6. Baraat Logistics & Travel Info
- `baraatLogistics`: `travelNote`, `distanceKm`, `travelTime`, `assemblyPoint`, `assemblyTime`, `vehicleNote`, `coordinatorName`, `coordinatorPhone`, `bhojanParkingNote`. Set `baraatLogistics` to `null` to hide the section.
- `travelInfo`: `railwayStation`, `busStand`, `airport`, `hotels` array.
- `contacts`: Array of family contacts with `phone` and `whatsapp: true/false`.

### 7. Features (`features`)
- `enableMusic`: `true` / `false`
- `enablePetals`: `true` / `false`
- `showEnvelopeIntro`: `true` / `false`
- `showDiyaLoader`: `true` / `false`

---

## Background Music Setup
1. Place an MP3 track (e.g. a Haryanvi dhol + shehnai instrumental) at:
   `public/audio/wedding.mp3`
2. Music **never** autoplays on load. It starts only when the visitor taps the envelope to open the invitation, and can be muted/unmuted anytime using the bottom-right audio button.

---

## Switching Theme & Language
- **Theme**: Change `themePreset` in `src/config/wedding.ts`.
- **Language**: Visitors can switch anytime between **हिन्दी**, **EN**, and **Haryanvi** using the top-right toggle. Their choice is saved in `localStorage`. All UI copy lives in `src/lib/i18n.ts`.

---

## Deploy on Vercel (Free)
1. Push this repository to GitHub / GitLab / Bitbucket.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Click **Deploy** (no environment variables needed).
4. Share the generated URL on WhatsApp—the Open Graph preview image (`src/app/opengraph-image.tsx`) updates automatically from `src/config/wedding.ts`!

---

## Checklist: Date/Venue Final Hone Ke Baad Ye Karo
- [ ] Update `groomName` and `brideName` in `src/config/wedding.ts`
- [ ] Set `weddingDate` (e.g. `"2026-12-15"`)
- [ ] Fill `varPaksh` and `vadhuPaksh` family names, gotra, and gaon
- [ ] Add `groomHome` address, `mapsLink`, and `embedMapUrl`
- [ ] Add `brideVenue` name, address, `city`, `mapsLink`, and `embedMapUrl`
- [ ] Set `date`, `startTime`, `endTime`, and `enabled: true/false` for each event
- [ ] Update `baraatLogistics` (`distanceKm`, `travelTime`, `assemblyTime`, coordinator phone)
- [ ] Set `whatsappConfirmNumber` and `contacts` phone numbers
- [ ] Add `public/audio/wedding.mp3`
- [ ] Run `npm run build` to verify zero errors, then push to redeploy on Vercel
