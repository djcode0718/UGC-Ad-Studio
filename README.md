# UGC Ad Studio 🎬

> Generate viral AI-powered UGC ads, scripts, hooks, storyboards, captions, and cinematic scene prompts in seconds.

UGC Ad Studio is an AI-native creative production platform built for modern short-form content creation. The app transforms a simple product brief into complete ad creatives optimized for TikTok, Instagram Reels, and YouTube Shorts.

Designed with a cinematic UI and fast creative workflows inspired by modern AI production studios.

---

# ✨ Features

## 🎯 AI Ad Generation

Generate:

* Viral hooks
* 30-second UGC scripts
* Shot-by-shot storyboards
* Thumbnail text
* Captions
* Hashtags
* CTA suggestions
* Cinematic AI image prompts

---

## 🎬 Storyboard Engine

Each generated ad includes:

* Scene breakdowns
* Camera directions
* Dialogue
* Visual descriptions
* AI image prompts

---

## 🧠 AI-Powered Workflow

Uses Gemini API to generate:

* Platform-optimized content
* Viral marketing hooks
* Creator-style scripts
* Short-form ad structures

---

## 🎨 Modern Cinematic UI

* Dark futuristic design
* Glassmorphism
* Smooth animations
* Timeline-based storyboard view
* Responsive layout
* AI startup aesthetic

---

# 🏗️ Architecture

```txt
                    ┌──────────────────┐
                    │     Frontend     │
                    │  Next.js + UI    │
                    └────────┬─────────┘
                             │
                             ▼
                  ┌────────────────────┐
                  │   API Route Layer  │
                  │   /api/generate    │
                  └────────┬───────────┘
                           │
                           ▼
                ┌────────────────────────┐
                │   Gemini AI Engine     │
                │ Prompt Engineering     │
                └────────┬───────────────┘
                         │
                         ▼
           ┌──────────────────────────────┐
           │ Structured Creative Response │
           │ Hooks • Scripts • Scenes     │
           └────────┬─────────────────────┘
                    │
                    ▼
        ┌─────────────────────────────┐
        │   UI Rendering Pipeline     │
        │ Tabs • Cards • Storyboards  │
        └─────────────────────────────┘
```

---

# ⚙️ Tech Stack

## Frontend

* Next.js 14
* TypeScript
* Tailwind CSS
* shadcn/ui
* Framer Motion

---

## AI

* Google Gemini API

---

## Deployment

* Vercel

---

# 🔄 Pipeline

## Step 1 — User Input

The user provides:

* Product name
* Product description
* Audience
* Tone
* Platform
* Goal

---

## Step 2 — Prompt Engineering

The backend dynamically constructs structured prompts optimized for:

* UGC ads
* TikTok/Reels formats
* Viral hooks
* Creator-style storytelling

---

## Step 3 — AI Generation

Gemini generates:

* Hooks
* Scripts
* Storyboards
* Captions
* Hashtags
* CTA
* Image prompts

---

## Step 4 — Structured Parsing

Responses are converted into clean JSON objects for frontend rendering.

---

## Step 5 — UI Rendering

The frontend displays:

* Interactive tabs
* Storyboard timelines
* Creative cards
* Copy-ready outputs

---

# 📂 Project Structure

```bash
UGC-Ad-Studio/
│
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts
│   │
│   ├── page.tsx
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── storyboard/
│   ├── cards/
│   └── forms/
│
├── lib/
│   └── gemini.ts
│
├── types/
│
├── public/
│
├── styles/
│
└── README.md
```

---

# 🚀 Getting Started

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/ugc-ad-studio.git
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Setup Environment Variables

Create a `.env.local` file:

```env
GEMINI_API_KEY=your_api_key_here
```

Get your free Gemini API key from:

[https://aistudio.google.com](https://aistudio.google.com)

---

## 4. Run Development Server

```bash
npm run dev
```

---

# 🌐 API Flow

## POST `/api/generate`

### Request

```json
{
  "productName": "Energy Drink",
  "targetAudience": "College Students",
  "platform": "Instagram Reels",
  "tone": "Cinematic",
  "goal": "Sales"
}
```

---

## Response

```json
{
  "hook": "...",
  "script": "...",
  "storyboard": [],
  "caption": "...",
  "hashtags": [],
  "cta": "...",
  "imagePrompts": []
}
```

---

# 🎥 Example Use Cases

* AI ad generation
* UGC campaign ideation
* TikTok/Reels scripting
* Brand content production
* Storyboard generation
* Creator workflow acceleration
* Marketing creative automation

---

# 🧩 Core Concepts

## Prompt Engineering

Structured prompts are used to maintain:

* Viral marketing structure
* Cinematic storytelling
* Platform-specific formatting
* High-engagement hooks

---

## AI-Native Design

The platform is designed as an AI-first creative workflow rather than a traditional dashboard.

---

## Fast Creative Iteration

Built for:

* rapid idea generation
* content experimentation
* scalable creative workflows

---

# 📸 Screenshots

Add screenshots here after deployment.

Example:

* Landing Page
* Storyboard Timeline
* AI Output Cards
* Mobile View

---

# 🛠️ Future Improvements

* AI-generated storyboard images
* Voiceover generation
* Video generation integration
* Export to PDF
* Multi-ad campaigns
* Brand memory system
* Team collaboration
* Prompt versioning

---

# 📈 Performance Goals

* Fast response generation
* Minimal backend complexity
* Clean structured outputs
* Mobile responsiveness
* Production-quality UI

---

# 🧪 Inspiration

Inspired by modern AI-native creative production platforms and next-generation content studios.

---

# 👨‍💻 Author

Built with AI-assisted workflows, creative automation, and modern frontend engineering.

---

# 📄 License

MIT License

---

# ⭐ If You Like This Project

Give it a star and share it with creators, marketers, and AI builders.
