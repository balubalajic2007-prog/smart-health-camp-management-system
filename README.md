# Smart Community Health Hub

**Connecting Communities. Empowering Healthcare. Powered by AI.**

An AI-powered community healthcare and smart health camp management platform connecting **Citizens**, **Doctors**, **Volunteers**, and **Administrators** through a full-stack React + Express + Socket.IO + Gemini AI ecosystem.

---

## Core Architecture

- **Frontend (`/src`)**: React 19, Vite, Tailwind CSS v4, Three.js interactive 3D hero scene, Framer Motion, GSAP ScrollTrigger, Recharts, jsPDF, SheetJS (`xlsx`), Socket.IO client.
- **Backend (`/server` & `/server.ts`)**: Node.js, Express.js, Socket.IO real-time queue server, JWT + bcryptjs RBAC authentication, rate limiting, audit logging, and `@google/genai` server-side AI integration (`gemini-4-hydrogen`).
- **Database**: Mongoose schemas (`/server/models/mongooseModels.ts`) for all 15 collections with automatic connection to MongoDB Atlas when `MONGODB_URI` is provided, and persistent local file storage (`data/healthhub.db.json`) when running locally without an external MongoDB cluster.

---

## Ten Integrated AI Capabilities

1. **AI Health Assistant**: Multilingual preventive health Q&A, medical term explanations, camp prep, and emergency escalation (108/112) with strict non-diagnostic guardrails.
2. **AI Health Risk Assessment**: BMI calculation, vital flags, Gemini preventive observations, Recharts trend tracking, and styled PDF downloads (`jsPDF`).
3. **Smart Health Camp Matching**: AI-ranked camp recommendations based on location, departments, and screening interests.
4. **AI Medical Report Analyzer**: Drag-and-drop JPG, PNG, or PDF upload with multimodal OCR extraction, reference-range highlighting, doctor discussion questions, and PDF summary export.
5. **AI Smart Camp Management**: Expected turnout, doctor staffing, and diagnostic kit forecasting from historical camp attendance.
6. **Multilingual Voice Health Assistant**: English, Kannada, Telugu, and Hindi voice input & speech readout.
7. **Smart Appointment & Live Queue**: Digital token generation, WebSocket queue updates, and AI wait-time estimation.
8. **AI Community Health Analytics**: Aggregated district screening trends with Gemini insights and multi-sheet Excel (`.xlsx`) / CSV export via SheetJS.
9. **AI Medical Resource Management**: Equipment and screening-kit inventory alerts and demand forecasting.
10. **AI Automated Health Follow-Up**: Doctor-authored follow-up plans translated into plain-language patient checklists.

---

## Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (copy `.env.example` to `.env`):
   ```env
   GEMINI_API_KEY="your_gemini_api_key"
   APP_URL="http://localhost:3000"
   MONGODB_URI="" # Optional MongoDB Atlas URI
   JWT_SECRET="your_secure_jwt_secret"
   ```

3. **Run in development**:
   ```bash
   npm run dev
   ```
   The full-stack Express + Vite + Socket.IO application runs on `http://localhost:3000`.

4. **Build and run in production**:
   ```bash
   npm run build
   npm start
   ```

---

## Demonstration Role Accounts

You can register a new Citizen, Doctor, or Volunteer account directly in the UI, or use the quick role buttons in the Sign In modal (`password: HealthHub@2026`):
- **Citizen**: `citizen@healthhub.org`
- **Doctor**: `doctor@healthhub.org`
- **Volunteer**: `volunteer@healthhub.org`
- **Admin**: `admin@healthhub.org`
