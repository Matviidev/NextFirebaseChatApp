# Next Chat App (Next.js + TypeScript + Firebase)

A realtime chat application built with **Next.js (App Router)**, **TypeScript**, **Firebase Authentication**, and **Cloud Firestore**, styled with **Tailwind CSS v4**

## Features

- **Email/password auth** with Firebase Auth (register, login, logout)
- **Realtime users list** (Firestore `onSnapshot`)
- **Realtime messages** per chatroom (ordered by time)
- **Last message preview** stored on chatroom documents
- **Emoji picker** in the message input
- **Random avatar** generated on registration

## Tech Stack

- **Framework**: Next.js 15 (React 19) + TypeScript
- **UI**: Tailwind CSS v4
- **Backend**: Firebase Auth + Cloud Firestore

## Firestore Data Model

Collections (see `src/enums/db-names.ts`):

- **`users`** (doc id = Firebase Auth `uid`)
  - `name`: string
  - `email`: string
  - `avatarUrl`: string (optional)
  - `createdAt`: Firestore server timestamp
- **`chatrooms`**
  - `users`: string[] (two user ids)
  - `usersData`: record keyed by uid (basic profile info used for display)
  - `lastMessage`: string | null
  - `timestamp`: Firestore server timestamp
- **`messages`**
  - `chatRoomId`: string
  - `sender`: string (uid)
  - `content`: string
  - `time`: Firestore server timestamp

## Requirements

- Node.js **18+** (recommended)
- A Firebase project with:
  - **Authentication** enabled (Email/Password)
  - **Cloud Firestore** enabled

## Environment Variables

Create a `.env.local` in the project root:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...
```

These are used in `src/config/firebaseConfig.ts`.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Then open the app (Next.js will print the URL in your terminal).

## Scripts

From `package.json`:

- **`npm run dev`**: start dev server (Turbopack)
- **`npm run build`**: production build (Turbopack)
- **`npm start`**: start production server
- **`npm run lint`**: run ESLint

## How it Works (app flow)

- **Home** (`/`): buttons to Login/Register
- **Register** (`/register`): creates Firebase Auth user + a `users/{uid}` Firestore document
- **Login** (`/login`): signs in and redirects to `/chats`
- **Chats** (`/chats`):
  - loads current user from Auth + Firestore user document
  - shows **Users** tab (start a chat) and **Chatrooms** tab (open existing)
  - chatroom view streams messages and allows sending new ones
