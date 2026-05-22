
# 🗺️ Itinera AI

### AI-Powered Travel Itinerary Planner

[![Live Demo](https://img.shields.io/badge/Live%20Demo-itinera--ai-brightgreen?style=for-the-badge&logo=vercel)](https://itinera-ai-one.vercel.app)
[![TypeScript](https://img.shields.io/badge/TypeScript-83.9%25-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Prettier](https://img.shields.io/badge/Code%20Style-Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)](https://prettier.io/)
[![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)](LICENSE)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

<br/>

[Live Demo](https://itinera-ai-one.vercel.app) · [Report Bug](https://github.com/IsmailBinMujeeb/itinera-ai/issues) · [Request Feature](https://github.com/IsmailBinMujeeb/itinera-ai/issues)

---

## About the Project

**Itinera AI** is a full-stack AI travel planner that generates personalised, day-by-day itineraries based on your destination, interests, travel dates, and budget. It combines a React frontend with a Node.js/Express backend that communicates with an AI language model (Gemini 3.5) to produce rich travel plans.

A standout feature is its built-in **OCR support** (via Tesseract.js), allowing users to scan physical travel documents, brochures, or handwritten notes and have them parsed directly into the planner.

Share your travel plans with friends and family via the **Download & Share** button, which saves the itinerary card as an image.

---

## Features

- **AI-Generated Itineraries** — Drag & Drop hotel bookings, flights, and activities. AI generates a detailed, day-by-day plan based on your document.
- **OCR Document Scanning** — Scan and extract text from physical travel documents using Tesseract.js and parsePDF (`eng.traineddata`)
- **Custom Trip Parameters** — Set destination, travel dates, interests, and budget preferences
- **Clean, Responsive UI** — Modern interface built with React, Tailwind CSS and ShadCN
- **Secure Backend** — API keys and sensitive config kept server-side via `.env`

---

## Tech Stack

### Frontend (`/client`)

| Technology | Purpose |
|------------|---------|
| **React** | UI framework |
| **TypeScript** | Type-safe components and logic |
| **Tailwind CSS** | CSS framework |
| **ShadCN** | UI component library |
| **Vite** | Lightning-fast dev server and bundler |

### Backend (`/server`)

| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express** | HTTP server and REST API |
| **MongoDB** | Database for storing user data and itineraries |
| **Tesseract.js** | OCR — extracts text from uploaded images/documents |
| **LangChain / Gemini** | Language model integration for itinerary generation |

### Tooling

| Tool | Purpose |
|------|---------|
| **Concurrently** | Run client and server simultaneously in development |
| **Prettier** | Consistent code formatting across the monorepo |
| **ESM Modules** | Native ES module support (`"type": "module"`) |

---

## 📁 Project Structure

```
itinera-ai/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # React context providers
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Route-level page components
│   │   ├── assets/          # Static assets (images, fonts)
│   │   ├── App.tsx          # Root application component
│   │   └── main.tsx         # Vite entry point
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
│
├── server/                  # Node.js + Express backend
│   ├── src/
│   │   ├── routes/          # Express route handlers
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/       # Custom middleware
│   │   ├── schemas/          # Zod validation schemas
│   │   ├── utils/           # Utility functions
│   │   └── index.ts         # Server entry point
│   └── package.json
│
├── .gitignore
├── .prettierrc              # Prettier formatting config
├── package.json             # Root workspace config (concurrently)
└── README.md
```

---

## ✅ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** `v20+` — [Download](https://nodejs.org/)
- **npm** `v11+` (comes with Node.js)
- An API key for Gemini

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/IsmailBinMujeeb/itinera-ai.git
cd itinera-ai
```

### 2. Install root dependencies

```bash
npm install
```

### 3. Configure environment variables

See [Environment Variables](#client-environment-variables) below, then:

```bash
# In /client
cd client && cp .env.example .env
# Fill in your API keys
```

```bash
# In /server
cd server && cp .env.example .env
# Fill in your API keys
```

### 4. Start the development server

```bash
# in the root
npm run dev
```

### 5. Watch Database (Optional)

```bash
# in the server directory
cd server && npm run quar
```

## 🔐 Environment Variables

Create a `.env` file inside the `server/` directory. **Never commit this file.**

### Client Environment Variables
```env
VITE_API_URL=http://localhost:3000
```

### Server Environment Variables
```env
PORT=3000
DB_URI=mongodb://localhost:27017/itinera-ai
CLOUD_NAME=
CLOUD_SECRET=
CLOUD_API_KEY=
ACCESS_TOKEN_SECRET=
ACCESS_TOKEN_EXPIRY=
REFRESH_TOKEN_SECRET=
REFRESH_TOKEN_EXPIRY=
CORS_ORIGIN=http://localhost:5173
GOOGLE_API_KEY=
UNSPLASH_ACCESS_TOKEN=
```

---

## Running Locally

From the **project root**, run both client and server simultaneously:

```bash
npm run dev
```

This uses `concurrently` to start:
- **Client** (Vite dev server) → `http://localhost:5173`
- **Server** (Express API) → `http://localhost:5000`

To run them individually:

```bash
# Client only
npm run dev:client

# Server only
npm run dev:server
```

---

## Available Scripts

All scripts are run from the **project root**:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both client and server concurrently |
| `npm run dev:client` | Start the Vite frontend dev server only |
| `npm run dev:server` | Start the Express backend dev server only |
| `npm run format` | Format all files with Prettier |
| `npm run check:format` | Check formatting without writing changes |

---

## Deployment

### Frontend (Vercel)

The frontend is deployed at **[itinera-ai-one.vercel.app](https://itinera-ai-one.vercel.app)**.

To deploy your own instance:

1. Push your repo to GitHub
2. Import the project in [vercel.com](https://vercel.com/)
3. Set the **root directory** to `client`
4. Add `VITE_API_BASE_URL` pointing to your deployed backend URL
5. Click **Deploy**

### Backend

Deploy the `server/` directory to any Node.js-compatible host:

- **Railway** / **Render** / **Fly.io** — set the root to `server/`, add your `.env` vars in the platform dashboard
- **VPS** — clone, install deps, use `pm2` or similar process manager

> Make sure to set all required environment variables on your hosting platform and update `VITE_API_BASE_URL` in the client build to point to your production API.

---

## Contributing

Contributions are welcome and appreciated! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit** your changes:
   ```bash
   git commit -m "feat: add your feature description"
   ```
4. **Push** to your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Open a Pull Request** on GitHub

### Code Style

This project uses **Prettier** for consistent formatting. Before submitting a PR, please run:

```bash
npm run format
npm run check:format
```

Configuration (`.prettierrc`):
- Single quotes
- Semicolons enabled
- 4-space tab width
- Trailing commas (ES5)
- 100 character print width

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

<div align="center">

Made with ❤️ and type-safety

⭐ **Star this repo** if you found it helpful!

</div>
