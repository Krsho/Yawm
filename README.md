# Yawm (يوم) — Daily Muslim Tracker

Yawm helps Muslims organise their daily worship and Islamic learning. Users track
obligatory and voluntary acts of worship (the five daily prayers, Sunnah prayers,
morning and evening adhkar, Qurʾan reading) and receive a Hadith and an Arabic
word every day.

Built with **React Native + Expo (SDK 58) + TypeScript** as a semester project for
the Cross-Platform Development course.

## Screens

| Screen | Purpose |
| --- | --- |
| Today | Greeting, date, daily progress, today's practices, knowledge of the day |
| Practices | All practices grouped into obligatory prayers, Sunnah prayers and daily worship, with filters and sorting |
| Practice Details | Description, progress, completion status, date and notes |
| Knowledge | Hadith of the Day (Arabic, translation, source, grade) and Arabic Word of the Day |
| Add / Edit Practice | Form for creating and customising a practice |
| History | Weekly overview and previous days |
| Settings & Routine | Daily routine toggles, reminders and account |

## Features

- [x] Expo TypeScript project that runs in Expo Go
- [x] Static versions of all seven screens with sample data
- [x] StyleSheet theme with light and dark mode, responsive layout and safe areas
- [x] Practice list with `SectionList`, filters, sorting, empty, loading and error states
- [x] Expo Router navigation with a dynamic practice detail route
- [x] Tabs and an Add / Edit Practice modal
- [x] Create and edit forms with validation
- [x] Global state for practices (Zustand store)
- [ ] Local persistence on the device
- [ ] Device feature (daily reminder notifications / haptics)
- [ ] Supabase email/password login and cloud data
- [ ] Android APK built with EAS

## Getting started

Requirements: Node.js 20+ and the **Expo Go** app on your phone.

```bash
git clone <repository-url>
cd yawm
npm install
npx expo start
```

Scan the QR code shown in the terminal with Expo Go (Android) or the Camera app (iOS).
The phone and computer must be on the same Wi-Fi network; otherwise run
`npx expo start --tunnel`.

## Project structure

```
src/
  app/               Expo Router routes: every file is a screen with its own address
    _layout.tsx      Root Stack: the tabs, plus the screens that open over them
    (tabs)/          Tab bar: Today (index), Practices, Knowledge, History
    practice/[id].tsx  Practice details (/practice/fajr, ...), a dynamic route
    settings.tsx     Settings, opened from the Today screen
    add-practice.tsx Add Practice form, shown as a modal
    edit-practice/[id].tsx  Edit Practice: the same form, filled with the saved practice
  components/        Reusable UI: Card, Badge, Button, Checkbox, ProgressBar/Ring…
  screens/           One file per screen
  data/mockData.ts   Static sample practices, hadith, Arabic word and history
  data/api.ts        Fake API: returns the sample practices after a short delay (until Supabase)
  store/practices-store.ts  Zustand store: the practices every screen reads, and the actions that change them
  constants/theme.ts Light and dark colours, spacing, radius and font sizes
  hooks/use-theme.ts Picks the light or dark colours from the phone's setting
  types/             Shared TypeScript types (Practice, Hadith, ArabicWord…)
  utils/             Date formatting, practice helpers and the form's validation rules
```

## Progress log

- **Week 4** — Project created with `create-expo-app` (blank TypeScript template).
  Added the theme, data types, sample data, reusable components and static
  versions of all seven screens, connected with a temporary bottom tab bar.
- **Week 5** (finished in Week 6) — Light and dark theme with a `useTheme` hook, used by
  every component and screen; summary row on the Practices screen; content limited to
  600 dp and centred on wide screens; ESLint and web support for checking layouts.
- **Week 6** — Practices screen rebuilt as a `SectionList` with the summary row and the
  filter and sort chips as its header. The practices come from a fake API with loading,
  error (Try again) and empty states and pull-to-refresh; a long press deletes a practice
  after a confirmation, and rows and chips are described for screen readers.
- **Week 7** — Switched to Expo Router. The practice details are a dynamic route,
  `/practice/[id]`, opened from the Practices list and the Today screen with
  `router.push`; an unknown id shows a "Practice not found" message.
- **Week 8** — The temporary state-based tab bar is replaced by Expo Router tabs in the
  `(tabs)` route group (Today, Practices, Knowledge, History). Add / Edit Practice opens
  as a modal over the tabs, and Settings is a route of its own.
- **Week 9** — One `PracticeForm` for adding and editing a practice: controlled inputs,
  chips for category, type and tracking, a target that appears only for counted practices,
  and validation messages under each field after the first press of Save. Every screen keeps
  the focused field above the keyboard. Saving goes through the fake API, and the list and
  details read the data again when they come back into view.

## Screenshots

| Light mode | Dark mode |
| --- | --- |
| ![Today screen in light mode](docs/home-light.png) | ![Today screen in dark mode](docs/home-dark.png) |

## Content sources

The Hadith of the Day is taken from *Sahih Muslim* (no. 2699). Hadith text, source and
grade are shown only where they are reliably established.
- **Week 10** — The practices live in one Zustand store (`src/store/practices-store.ts`),
  loaded once in the root layout. Today, Practices, the details and both forms read it
  with selectors, so adding, editing or deleting a practice shows on every screen at once;
  the reloads on focus from Week 9 are gone.
