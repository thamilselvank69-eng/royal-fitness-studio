<div align="center">
  <img src="public/images/royal-gym/royal-crest-logo.png" alt="Royal Fitness Studio Logo" width="110" />
  <h1>ROYAL FITNESS STUDIO</h1>
  <p><strong>2,500 Sq Ft AC Unisex Gym &amp; AI-Powered Fitness Platform — Vedasandur</strong></p>
  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20Auth%20%2B%20RLS-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  </p>
</div>

---

<div align="center">
  <img src="public/images/royal-gym/gym-interior-hero.jpg" alt="Royal Fitness Studio 2,500 Sq Ft AC Arena" width="100%" style="border-radius: 12px;" />
</div>

## Overview

**Royal Fitness Studio** (Estd. 2012, led by Founder & Managing Director **D. Parthasarathy**) is a full-stack gym management, member tracking, and AI-assisted fitness platform built with **React, TypeScript, Tailwind CSS, and Supabase**.

It combines a high-converting public showcase with a live, RLS-secured **Member Portal**, **Owner/Admin Dashboard**, **FitTrack AI 3D Studio**, and an interactive **6,554+ Exercise Video Library** with an **Anatomical Body Map**.

---

## Key Features

| Module | Capabilities |
| :--- | :--- |
| **Authentication & Security** | Supabase Auth (Email/Password + Google OAuth), role-based access control (`member`, `trainer`, `owner`), disposable/fake email blocking, and strict PostgreSQL Row Level Security (RLS). |
| **Member Portal** | Personal fitness profile, workout & daily progress logging, monthly progress reports, membership & payment history, and trainer assignments. |
| **Owner / Admin Portal** | Live KPIs, lead CRM (with CSV export), membership activation, payment verification, workout & nutrition plan management, and global challenges/leaderboards. |
| **FitTrack AI & 3D Body Map** | Interactive male/female anatomical muscle map, 6,554+ searchable exercises with video/GIF demonstrations, BMI & Indian Diet Planner, and AI Coach. |
| **Mobile-First Responsive UI** | Full mobile navigation drawer with direct access to Member Portal, Owner Portal, FitTrack AI, and Exercise Library. |

---

## Facilities & Training Floor

<div align="center">
  <table>
    <tr>
      <td align="center" width="50%">
        <img src="public/images/royal-gym/strength-equipment.jpg" alt="Alpine Strength Equipment" width="100%" />
        <br /><sub><b>Alpine Imported Biomechanics &amp; Strength Floor</b></sub>
      </td>
      <td align="center" width="50%">
        <img src="public/images/royal-gym/cardio-machines.jpg" alt="Cardio & Conditioning Zone" width="100%" />
        <br /><sub><b>24/7 AC Cardio &amp; Conditioning Zone</b></sub>
      </td>
    </tr>
  </table>
</div>

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, Three.js
- **Backend & Database**: Supabase (PostgreSQL 17, Auth, Row Level Security, Edge Functions)
- **Migrations**: Versioned SQL migrations in [`supabase/migrations/`](supabase/migrations)

---

## Getting Started

### 1. Clone & Install
```bash
git clone <your-github-repo-url>
cd "ROYAL GYM PROJECT 2"
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and add your Supabase project credentials:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Run Locally
```bash
npm run dev
```

### 4. Production Build & Preview
```bash
npm run build
npm run preview
```

---

<div align="center">
  <p>Built for <strong>Royal Fitness Studio, Vedasandur</strong> • Open 24/7 • Women's Safe Shift: 10:00 AM – 4:00 PM</p>
</div>
