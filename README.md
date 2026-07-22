# Homie

Homie is a warm, pink-themed Next.js app built around a cute teddy-bear companion. The experience combines emotional memory tracking, chat and voice input, memory search, and a soft visual identity designed to feel supportive and personal.

Created by Beenish Tasaffar.

The current build is intentionally zero-config: user data, memories, and preferences live in the browser via `localStorage`, so the app works instantly on Vercel or Netlify with no database or account setup. That means data persists per device and browser, but it is not synced across devices.

## Release Note

- Local-first browser persistence
- Theme-aware UI across the full app
- Homie teddy-bear companion and polished screens
- Chat, voice, and timeline interactions
- Zero-config deployment to Vercel or Netlify

## Overview

The app centers on a teddy-bear character called **Homie**. The bear acts as the emotional anchor of the interface while the rest of the product supports:

- mood and memory exploration
- chat and voice interaction
- semantic memory search
- emotional timeline visualization
- authentication and app screens

## Visual Identity

The design language is intentionally soft and friendly:

- pink and blush palette
- rounded shapes and gentle contrast
- cute mascot-driven branding
- calm, comforting UI motion
- light glass and card surfaces
## App Screenshots

<img width="893" height="839" alt="image" src="https://github.com/user-attachments/assets/875882d0-426d-48c5-b100-d14189969c99" />
<img width="756" height="670" alt="image" src="https://github.com/user-attachments/assets/33afc20e-fb78-420d-834f-7893fef0209a" />
<img width="619" height="578" alt="image" src="https://github.com/user-attachments/assets/1b17c4fc-3491-4e54-8f9c-fda54783684f" />

## Teddy Bear Structure

The Homie bear component is the visual signature of the app. It is styled as a chibi teddy bear with:

- rounded head and body proportions
- visible ears, cheeks, paws, and outline details
- expressive eyes and soft facial features
- a mascot look that works well in hero sections and empty states

This structure gives the product a recognizable emotional identity instead of a generic app illustration.

## Core Features

- Emotional timeline and mood history visualization
- Chat and voice interaction
- Speech-to-text input
- Memory search for past context
- Authentication flow
- Mobile app screens and reusable UI components
- Browser-persisted state via `localStorage`

## Architecture

```mermaid
graph TD
    subgraph Mobile ["Mobile App Package - React Native"]
        ET["Emotional Timeline<br/>Mood History Visualization"]
        CVI["Chat and Voice Interaction<br/>Speech-to-Text Input"]
        AS["App Screens<br/>Mobile UI Components"]
        TBI["Teddy Bear Interface<br/>Animated Homie Character"]
    end

    subgraph Backend ["Backend Package - Node.js + Express"]
        APIG["API Gateway<br/>REST Routes"]
        AUTH["Authentication Module"]
        MPS["Memory Processing Service"]
        MSC["Memory Search Controller"]
    end

    subgraph AI ["AI and Memory Processing Package"]
        NLP["NLP Engine<br/>Context Understanding"]
        SA["Sentiment Analysis<br/>Emotion Detection"]
        SS["Semantic Search<br/>Vector Embeddings"]
    end

    subgraph DB ["Database Package - MongoDB"]
        UDS["User Data Store"]
        MS["Memory Store<br/>Text, Emotion, People, Tags"]
        ES["Embeddings Store<br/>Vector Index"]
    end

    %% Flow Connections
    ET -->|fetch mood data| APIG
    CVI -->|user input voice/text| TBI
    TBI --> APIG
    AS -->|search queries| APIG
    
    APIG --> AUTH
    APIG --> MPS
    APIG --> MSC
    
    MSC -.->|retrieved memories| TBI
    
    AUTH --> UDS
    MPS -->|analyze emotion + context| NLP
    MPS --> SA
    MSC -->|natural language query| SS
    
    NLP -->|structured memory| MS
    SA -->|emotion metadata| MS
    SS -->|vector retrieval| ES
```

### Current Runtime Behavior

The repository in this workspace does not include a live server-side database layer yet. The working app behavior is browser-first:

- preferences are stored in `localStorage`
- memories are stored in `localStorage`
- authentication state is local to the device/browser
- deployment requires no database setup

### Future Database Swap

If cross-device accounts are added later, the storage layer can be swapped out cleanly without changing the UI:

- replace the browser storage module with API calls
- keep the component layer intact
- point the data layer at a real backend such as MongoDB, Supabase, or Firebase

## Project Structure

```text
homie-app/
├── components/
│   └── homie-bear.tsx
├── DEPLOYMENT.md
├── package.json
└── README.md
```

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Build

```bash
npm run build
```

## Start Production

```bash
npm start
```

## Notes

- The README is written to match the current Homie teddy-bear concept rather than a generic app template.
- The architecture is shown directly in the README so the document stands on its own.
- The current implementation is local-first; database-backed sync is an optional future upgrade.
