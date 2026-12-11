<h1 align="center">HealthAI · Vitality</h1>

<p align="center">
  <b>Put sleep, fitness, and the next question in one place.</b><br>
  <sub>An Expo health-tracking prototype with onboarding, dashboards, and a chat interface.</sub>
</p>

![HealthAI's goal-selection step in the actual Expo web app](docs/readme/overview.jpg)

## ▍The demo

![The running app opens onboarding, enters a sample name, and moves to goals](docs/readme/demo.gif)

This capture shows the key-free Expo web onboarding. It does not query a health device or call the chat backend.

```mermaid
flowchart LR
    A["Name, goals, and focus"] --> B["Health dashboard"]
    B --> C["Sleep and fitness views"]
    B --> D["Health context for chat"]
    D --> E["Express API → OpenAI"]
```

## ▍Run it

```sh
npm ci
npm run web
```

The web script starts Expo at `http://localhost:5000`. For device development, use `npm run android` or `npm run ios` with the corresponding tooling.

The chat path is separate: `OPENAI_API_KEY` is a server-side setting and `npm run dev` starts the Expo web process and the Express proxy together. Chat sends selected health context to the server and the configured provider; it is **not** an on-device model. Use demo data and treat output as general wellness guidance, not medical advice.

| Path | Role |
| --- | --- |
| [`app/onboarding/`](app/onboarding) | Welcome, name, goals, and focus |
| [`app/(tabs)/`](app/%28tabs%29) | Dashboard, fitness, sleep, and chat |
| [`components/health/`](components/health) | Health cards, calendars, and shared UI |
| [`server/index.js`](server/index.js) | Express chat API and web proxy |

See [the project notes](replit.md) for the more detailed architecture and Replit configuration.
