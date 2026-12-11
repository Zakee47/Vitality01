<h1 align="center">HealthAI</h1>

<p align="center">
  <b>See how you slept. Log how you moved. Ask about the patterns.</b><br/>
  <sub>A mobile-first health dashboard with sample data and an AI coach.</sub>
</p>

<p align="center">
  <img alt="Expo SDK 54" src="https://img.shields.io/badge/Expo-SDK%2054-18181b?style=flat-square&amp;logo=expo"/>
  <img alt="React Native 0.81" src="https://img.shields.io/badge/React%20Native-0.81-087ea4?style=flat-square&amp;logo=react&amp;logoColor=white"/>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&amp;logo=typescript&amp;logoColor=white"/>
  <img alt="Express 5" src="https://img.shields.io/badge/Express-5-27272a?style=flat-square&amp;logo=express"/>
  <img alt="OpenAI GPT-4o mini" src="https://img.shields.io/badge/OpenAI-GPT--4o%20mini-b4232d?style=flat-square"/>
</p>

<p align="center">
  <img src="docs/assets/healthai-demo.gif" alt="Loop of HealthAI's Home, Sleep, Fitness, and AI Coach screens" width="880"/><br/>
  <sub>Edited loop of local Expo web captures using sample data. No live AI response is shown.</sub>
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#pipeline-at-a-glance">Pipeline</a> ·
  <a href="#demo">Demo</a> ·
  <a href="#quick-start">Quick start</a>
</p>

---

## Overview

Last night's sleep and this week's workouts are easier to make sense of when you can see them together. HealthAI puts daily activity, sleep stages, and fitness history in one app. It starts with generated sample sleep and workout records, lets you log workouts, and can send a summary of that history and your goals to the AI coach when the chat server is configured.

## Pipeline at a glance

```mermaid
flowchart LR
    A["Onboarding<br/>Name, goals, focus areas"] --> B["Health store<br/>Profile, sample history, logged workouts"]
    B --> C["Home, Sleep, Fitness"]
    C -->|Log workout| B
    B -->|7- and 30-day summaries| D["AI Coach"]
    D -->|Messages and health context| E["Express<br/>POST /api/chat"]
    E <-->|Request and reply| F["OpenAI<br/>GPT-4o mini"]
    E -->|Reply| D
```

| Component | What it does |
| --- | --- |
| **Onboarding** · [Expo Router screens](app/onboarding/index.tsx) | Collects a name, health goals, and focus areas. |
| **Health store** · [`healthStore.ts`](stores/healthStore.ts) | Seeds sample sleep and workout history, keeps new workouts in memory, and builds 7- and 30-day summaries for chat. |
| **Dashboard** · [Home](app/%28tabs%29/index.tsx) · [Sleep](app/%28tabs%29/sleep.tsx) · [Fitness](app/%28tabs%29/fitness.tsx) | Shows daily metrics, sleep stages and history, and workout history with a workout log. |
| **AI Coach** · [Chat screen](app/%28tabs%29/chat.tsx) · [Express server](server/index.js) | Sends messages and health context to `/api/chat`. The server calls GPT-4o mini; if the request fails, the client shows a canned reply. |

## Demo

| Home | Sleep | Fitness | AI Coach |
| :---: | :---: | :---: | :---: |
| <img src="docs/assets/dashboard.png" alt="Home dashboard with strain, recovery, and sleep rings" width="190"/> | <img src="docs/assets/sleep.png" alt="Sleep Monitor with a sample night and sleep stage chart" width="190"/> | <img src="docs/assets/fitness.png" alt="Fitness tab with daily activity and workout shortcuts" width="190"/> | <img src="docs/assets/coach.png" alt="AI Coach screen showing suggested questions before any message is sent" width="190"/> |

These screenshots come from the local Expo web app. The health readings shown are sample values.

## Quick start

Use Node.js 20.19.4 or later and npm. Install from the lockfile, then start the web UI without an API key:

```bash
npm ci
npm run web
```

Open [localhost:5000](http://localhost:5000) and finish onboarding. You can browse the sample history and log workouts without the chat API.

**Enable live AI Coach replies:** stop the web-only process, set `OPENAI_API_KEY` in your shell, and run:

```bash
npm run dev
```

Open [localhost:5000](http://localhost:5000) again. Express serves `/api/chat` and proxies the web UI to Expo on port `8081`. Use sample data when trying the coach: the server sends the conversation and health context to OpenAI.

**Checks:** [`package.json`](package.json) defines a Jest runner, but the repo currently has no test files. To run Jest once without watch mode:

```bash
npm run test -- --watchAll=false --passWithNoTests
```
