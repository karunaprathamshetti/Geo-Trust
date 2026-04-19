# 🛡️ Geo-Trust: Next-Gen Decentralized Land Registry (Live Production Platform)

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Railway](https://img.shields.io/badge/Railway-Deploy-0B0D11?logo=railway&logoColor=white)](https://railway.app/)
[![Vercel](https://img.shields.io/badge/Vercel-Production-000000?logo=vercel&logoColor=white)](https://vercel.com/)

**Geo-Trust** is a premier, blockchain-powered geospatial registry platform. By merging high-precision GIS mapping with an immutable digital ledger, Geo-Trust provides a production-grade system for secure property life-cycle management. It features a live Full-Stack architecture with a persistent MongoDB database and a cinematic Glassmorphism UI.

🚀 **Live Demo**: [geo-trust-seven.vercel.app](https://geo-trust-seven.vercel.app)

---

## ✨ Core Pillars & New Features

### 📍 1. Exact Plot-Level Geospatial Identity
*   **Precision Mapping**: Integrated **Leaflet** & **OpenStreetMap** (OSM) for exact GPS coordinate capture.
*   **Mobile Deep-Linking**: One-click navigation to property boundaries via **Google Maps** native app integration using `geo:` schemes.
*   **Property MiniMaps**: Every registry record includes a live, interactive map preview of the specific plot.

### 🏛️ 2. Live Decentralized Ledger (Full-Stack)
*   **Persistent Registry**: Migrated from simulation to a live **Node.js/Express** API connected to a **MongoDB Atlas** cluster.
*   **Hybrid State Machine**: Real-time sync between live database records and local storage fallback for 100% uptime.
*   **8s Consensus Simulation**: Advanced validator loop simulating real-world blockchain latency and transaction finality.

### 📊 3. Live Registry Intelligence
*   **Interactive Analytics**: Upgraded Reports page with glassmorphism dashboards via **Recharts**, showing real-time "Total Value on Chain" and "Network Health."
*   **Block Explorer**: A real-time monitor tracking the most recent 20 network status updates with precision "Pending" and "Transferred" indicators.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | [React 19](https://reactjs.org/) (Strict Mode) |
| **API Backend** | [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/) |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/atlas/database) (NoSQL Ecosystem) |
| **GIS / Mapping** | [Leaflet](https://leafletjs.com/) + [OpenStreetMap](https://www.openstreetmap.org/) |
| **Build Tool** | [Vite](https://vitejs.dev/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Auth** | [Google Identity Services](https://console.cloud.google.com/) (OAuth 2.0) |

---

## 🚀 Production Deployment

### 1. Backend (Railway)
1.  Deploy the root repository to [Railway.app](https://railway.app/).
2.  **Environment Variables**:
    - `MONGODB_URI`: Your MongoDB Atlas connection string (e.g., `mongodb+srv://...`).
    - `PORT`: Leave blank for automatic management or set to `5000`.
3.  **Root Settings**: Ensure the service is pointed to the `backend/server.js` listener.

### 2. Frontend (Vercel)
1.  Import the repository to [Vercel](https://vercel.com/).
2.  Set **Root Directory** to `frontend`.
3.  **Environment Variables**:
    - `VITE_API_URL`: Your live Railway URL (e.g., `https://.../api`).
    - `VITE_GOOGLE_CLIENT_ID`: Your Google OAuth client ID.

---

## ⚡ Developer Quick Start

### 1. Installation
```bash
git clone <repository-url>
npm install                     # Install root deployment dependencies
cd backend && npm install       # Setup API
cd ../frontend && npm install   # Setup UI
```

### 2. Database Initialization
Once deployed, run the seed command once to populate your MongoDB cluster:
`GET https://your-api.railway.app/api/properties/seed`

### 3. Running Locally
- **Backend**: `node backend/server.js` (at `http://localhost:5000`)
- **Frontend**: `cd frontend && npm run dev` (at `http://localhost:5173`)

---

## 🛡️ License & Architecture
Distributed under the **MIT License**.
*   `backend/server.js`: Centralized REST API for properties and transactions.
*   `frontend/src/context/RegistryContext.jsx`: The heart of the platform's state-management and API coordination.
*   `smart_contracts/`: Foundry/Solidity implementation for future on-chain migration.

**Geo-Trust** — *Securing the world's most valuable assets, one block at a time.*
