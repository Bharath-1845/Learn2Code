![alt text](image.png)# 🐍 Learn2Code — Gamified Python Learning Platform

[![GitHub Repo](https://img.shields.io/badge/GitHub-Learn2Code-blue?logo=github)](https://github.com/Bharath-1845/Learn2Code)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.14-blue?logo=python)](https://python.org)
[![Next.js](https://img.shields.io/badge/Next.js-14.2%20(App%20Router)-black?logo=next.js)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-teal?logo=fastapi)](https://fastapi.tiangolo.com)

> **Transforming Python education from passive memorization into an interactive, progression-based mastery adventure.**  
> *Core Learning Loop: Learn → Practice → Play → Code → Assess → Master → Unlock*

---

## 🌟 Project Highlights

- **Progression-Based Curriculum**: 7 full Beginner Worlds + Grand Finale Boss Battle (*Pythos the Synthesizer*).
- **Rich Interactive Topic Lessons**:
  - Full markdown parsing with syntax-highlighted code snippets, visual comparison tables, and callouts (`💡 Pro Tip`, `⚠️ Common Gotchas`).
  - **Interactive Concept Simulators**: Live interactive tools for every topic (e.g. Operator Arena Calculator for `//`, `%`, `**`; Variable Memory Vault; Condition Gatekeeper; Loop Stepper).
  - **Audio Narration**: Built-in browser text-to-speech reader for auditory learners.
  - **Cheat Sheets & Gotchas**: High-yield reference cards with side-by-side `❌ Don't Do This` vs `✅ Do This Instead` code comparisons.
- **Dual-Engine Gamified Game Arena**:
  - **🔴 Red Ball Runner**: Progressive multi-world platformer with horizontal camera tracking, moving elevator platforms, hazards, and an **interactive Python question modal on every star**.
  - **🐸 Python Froggy (PyFroggy)**: 2D pond game where frogs execute authentic Python list indexing, slicing, and commands (`lilypads[0]`, `lilypads[-1]`) with animated leap arcs.
- **In-Browser Sandboxed Python Execution**:
  - Full Monaco Editor powered by isolated Python execution with live `stdout`/`stderr` and automated test evaluation.
  - Isolated editor state per level with a "Reset Template" button.
  - **Copy-Paste Protection**: Test case expected values and requirements are protected (`user-select: none`) to prevent copying answers and encourage genuine coding.
- **Adaptive Student Dashboard**:
  - Full 7-topic Python skill radar tracker.
  - Quick Action Navigation Hub (World Map, Game Arena, Code Sandbox, Boss Battle).
  - 4-step mission objective roadmap (*1. Lesson*, *2. Game*, *3. Code*, *4. Assessment*).
- **AI Socratic Learning Assistant**: Progressive hint generator (Levels 1, 2, 3) that guides student thinking without spoiling solutions.
- **Gamification Mechanics**: XP rewards, 10 Player Levels, streak counters, badges/achievements, and celebratory particle animations.
- **Dual Visual Theme**: Dark mode and Light mode with persistent state.

---

## 🏗️ Architecture & Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript, Monaco Editor, Lucide Icons, Canvas Confetti |
| **Styling** | Vanilla CSS Design System with CSS Custom Properties (Dark / Light themes) |
| **Backend** | FastAPI (Python 3.11 / 3.14), Pydantic v2, Python-Jose / PyJWT, Passlib / Bcrypt |
| **Database** | SQLite (development) / PostgreSQL (production) with SQLAlchemy 2.0 ORM |
| **Sandbox Execution** | Piston Sandbox API + Fallback Subprocess Runner |
| **AI Integration** | Google Gemini API (`gemini-1.5-flash`) with intelligent heuristic fallback |

---

## 🗺️ Beginner Curriculum Map

| # | World | Theme | Game Mechanics | Boss / Climax Challenge |
|---|---|---|---|---|
| **1** | **Python Foundations** | 🌱 Forest of Syntax | *Red Ball (3 Stars) / Froggy Leap* | Print Galactic Greeting |
| **2** | **Variables & Data** | 📦 Data Vault | *Red Ball (Moving Platforms) / Type Vault* | Character Profile Generator |
| **3** | **Operator Arena** | ⚡ Electric Colosseum | *Red Ball (Elevators & Spikes) / Operator Hop* | Price & Discount Calculator |
| **4** | **Decision Dungeon** | 🏰 Castle of Branching | *Red Ball (Forked Paths) / Condition Filter* | Dungeon Gatekeeper Logic |
| **5** | **Loop Mountains** | 🏔️ Peaks of Iteration | *Red Ball (Rhythm Chasms) / Range Stepper* | Ascent Counter Loop |
| **6** | **Collection City** | 🏙️ Metropolis of Inventories | *Red Ball (Skyscrapers) / Froggy Indexing* | Peak Score Extractor |
| **7** | **Function Factory** | ⚙️ Assembly Line | *Red Ball (Mega Gauntlet) / Function Machine* | Power Generator Function |
| **Boss** | **The Beginner Boss** | 🐉 Pythos the Synthesizer | *Multi-Stage Showdown* | Grand Multi-Concept Synthesis |

---

## 🚀 Quickstart Guide

### Option 1: Direct Local Execution (Windows / macOS / Linux)

#### 1. Start the Backend API
```bash
cd backend

# Create virtual environment (if not already created)
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# Install dependencies
python -m pip install -r requirements.txt

# Run the FastAPI server with hot-reload
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
> **Tip for Windows**: Using `python -m uvicorn` and `python -m pip` bypasses Windows AppLocker / WDAC application control policies.
>
> *Database automatically creates all tables and seeds curriculum and achievements on first startup!*  
> *Swagger Interactive API Documentation: `http://127.0.0.1:8000/docs`*

#### 2. Start the Frontend
```bash
cd frontend

# Install dependencies
npm install

# Run Next.js in development mode
npm run dev
```
> *Open your browser at: `http://localhost:3000`*

---

### Option 2: Docker Compose
```bash
docker compose up --build
```
This boots PostgreSQL, the Piston sandbox runner, the FastAPI backend, and the Next.js frontend in isolated containers.

---

## 🛠️ Helper Scripts (Backend)

Run these inside `backend/` with your virtual environment active:

- **Create Demo Accounts (Pre-filled XP, badges & progress):**
  ```bash
  python create_demo_user.py
  ```
  - **Student**: `demo@code2learn.dev` / `demouser123`
  - **Admin**: `admin@code2learn.dev` / `adminuser123`

- **Reset Database & Create Clean Admin:**
  ```bash
  python reset_users.py
  ```
  - **Admin**: `admin@code2learn.com` / `admin123`

---

## 📡 API Endpoints Summary

### Authentication (`/api/auth`)
- `POST /register`: Create student/admin account and unlock World 1
- `POST /login`: Return access & refresh JWT tokens
- `GET /me`: Current user and profile details
- `PUT /profile`: Update avatar, bio, or theme

### Curriculum (`/api/curriculum`)
- `GET /modes`: List modes (Beginner, Intermediate, Advanced)
- `GET /worlds`: List worlds with user unlock status
- `GET /lesson/{topic_id}`: Full markdown lesson with interactive metadata
- `POST /lesson/{topic_id}/complete`: Record lesson completion (+20 XP)
- `GET /mini-practice/{topic_id}`: Interactive knowledge checks
- `POST /mini-practice/{topic_id}/submit`: Check answers (+20 XP)

### Challenges & Sandbox (`/api/challenges`)
- `GET /topic/{topic_id}`: Coding challenge + visible test cases
- `POST /run`: Sandbox code runner (live stdout/stderr)
- `POST /submit`: Evaluate against all test cases (+75 XP)
- `GET /game/{topic_id}`: Interactive game setup (Red Ball & Froggy)
- `POST /game/{game_id}/submit`: Record game score (+50 XP)
- `GET /boss/{world_id}`: Multi-stage Boss Battle
- `POST /boss/{boss_id}/submit`: Record boss defeat (+250 XP)

### Assessments (`/api/assessments`)
- `GET /topic/{topic_id}`: Adaptive randomized question set
- `POST /topic/{topic_id}/submit`: Grade, update skill profile, unlock mastery (+100 XP)

### Progress & Dashboard (`/api/progress`)
- `GET /dashboard`: Full student stats, 7-topic skill radar, streak, badges
- `GET /achievements`: List all achievements and unlock status

### AI Assistant (`/api/ai`)
- `POST /hint`: Progressive Socratic hints (Level 1, 2, 3)
- `POST /explain`: Explain programming concepts and errors
- `GET /recommend`: Personalized next recommendation based on weak areas

### Admin (`/api/admin`)
- `GET /stats`: Overall system metrics
- `GET /users`: Student roster and status toggles

---

## 🛡️ License
MIT License. Built with ❤️ for computer science learners worldwide.
