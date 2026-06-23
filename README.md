# 🎓 Premier Admissions Counseling Hub

Welcome to the **Premier Admissions Counseling Hub** — a comprehensive, fully interactive web application meticulously designed to guide students and parents through college discoverability, match fitness prediction, and seat allotment tracking.

This platform specializes in highlighting active admissions channels for India's foremost educational ecosystems:
- **BITS Pilani** (via BITSAT)
- **Anna University** (via TNEA counseling)
- **VIT Vellore** (via VITEEE parameters)

---

## 🚀 Key Functional Modules

### 🗺️ 1. Smart College Explorer (Discover Mode)
*   **Intelligent Search & Filtering:** Filter colleges by state, fee structures, minimum placement values, entrance exam requirements (BITSAT, TNEA, VITEEE, JEE), and NIRF rankings.
*   **Layout Adaptability:** Instantly switcher between dynamic **Grid** and high-density **List** views.
*   **Match Simulation Quiz:** Take an interactive 4-step AI profile questionnaire mapping student values (automation, research, campus life, research) directly to suggested colleges.

### 📊 2. Dynamic College Compare Matrix
*   **Iterative Comparison:** Select multiple colleges side-by-side.
*   **Comparative Analysis:** Directly compare essential metrics including Average Fees, Compensation Packages, Entrance Exams, and Location on a unified matrix.
*   **Direct Management:** Easily add or remove target schools directly from the comparison screen.

### 🔮 3. Score-Based FIT Match Predictor
*   **Real-time Probability Simulator:** Enter your exact JEE percentile or state score to calculate custom matching indexes.
*   **Algorithmic Breakdown:** Evaluates cutoffs into clear status categories: **High Match** (Above safety buffer), **Moderate Match** (Awaiting secondary counseling rounds), or **Reach Match** (Target margins present).

### 💼 4. My Personal Admissions Portal
*   **Aravind's Journey (65% Complete Dashboard):** A specialized interface tracking submitted application timelines, registration status, and checklists.
*   **Live Application Audit Logs:** Expandable real-time tracking audit charts demonstrating document check stages and fee receipts.
*   **Score Profile Widget:** Fast-edit utility to modify the core JEE score profile which instantly recalculates matching values across the site.
*   **Saved & Shortlisted Colleges:** Quick access hub to review earmarked campuses or launch immediate application flows.

### 📄 5. In-Depth College Profiling (Detail View)
*   Provides comprehensive, eye-catching visual dossiers including:
    *   **Financial Breakdowns:** Annual fees vs. ROI (Average & Highest Placement packages).
    *   **Timetable Calendars:** Exact admission deadline registers.
    *   **Campus Dossiers:** Hostel statistics, laboratory facilities, and accreditation lists.

---

## 🛠️ Modular React & Next.js Architecture

The application is engineered with professional-grade software patterns. Key logic has been refactored out into high-integrity, reusable sub-components located in the `/components` folder:

*   📂 `/components/CollegeCard.tsx`: Standardized card renderer supporting both List and Grid views, equipped with exit/entrance transitions, shortlist markers, and dynamic action buttons.
*   📂 `/components/ScoreProfileWidget.tsx`: Multi-view interactive component for viewing and editing JEE credentials inline with proper validation rules.
*   📂 `/components/ApplicationRow.tsx`: Rich application tracker displaying state progress lines, remark indexes, and nested real-time audit logs.
*   📂 `/components/SavedCollegeMiniCard.tsx`: Focused micro-view card displaying saved colleges with instant removal hooks and details entry routing.
*   📂 `/components/PredictorResultRow.tsx`: High-performance horizontal result row displaying custom fit criteria badges and dynamic color indicators.

---

## 💻 Tech Stack & Integrations

- **Framework:** Next.js (App Router with fully optimized Client/Server boundaries)
- **Language:** TypeScript (Type-safe schemas defined in `types.ts`)
- **Styling:** Tailwind CSS (Fluid responsive boundaries across Mobile & Ultra-Wide Desktop layouts)
- **Icons:** Lucide React
- **Animations:** Motion (smooth transitions, staggered entries, and micro-hover states)

---

## ⏱️ Development & Build Tasks

To initialize and run this application locally:

### 1. Install Dependencies
```bash
npm install
```

### 2. Live Development Server
```bash
npm run dev
```

### 3. Verify Constraints & Code Integrity (Linter)
```bash
npm run lint
```

### 4. Build for Production
```bash
npm run build
```
