<div align="center">

# ✦ Ink & Iris ✦

### The digital literary home of Jaya Roy Chowdhury

*Author. Educationist. Dow Hillian.*

An animated, surreal author website where every book is a floating island, backed by a small Express server that delivers readers' letters straight to her inbox.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-E0573F?logo=framer&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)

</div>

---

## ✨ Overview

The site has one animated home page and four simple, fast pages behind it.

| Page | What it does |
|---|---|
| **Home** | A living scene of layered hills, drifting mist, a pulsing sun and eclipse, rising dew, and one floating island per book. The layers shift with the pointer. |
| **Books** | A filterable grid (All, Stories, Essays, Education) with a detail popup and a link to find each book. |
| **Her story** | A scroll-revealed timeline of her life in teaching, speaking and writing. |
| **Education** | Her work for teachers and school leaders, with an invitation to speak. |
| **Write to her** | A validated contact form. Letters are emailed to the author with the visitor set as Reply-To. |

**Motion design (Framer Motion):** letter-by-letter title reveal, pointer parallax with springs, looping floating islands, shared-layout filter and nav indicators, spring-in dialogs, `AnimatePresence` page transitions, and scroll-triggered reveals. Everything respects `prefers-reduced-motion`.

**Palette:** peach, deep teal, marigold, coral and plum. Colours that clash on purpose yet share one warmth. Light and dark themes follow the visitor's system setting.

## 🧰 Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 18, Vite 5, Tailwind CSS 3, Framer Motion 11 |
| Backend | Node.js 18+, Express 4, Nodemailer, Helmet, express-rate-limit |
| Email | Gmail SMTP with an app password |
| Hosting | Render (Blueprint included) |

## 🏗️ Architecture

```mermaid
flowchart LR
  V[Visitor] -->|browses| C[React app<br/>client/dist]
  C -->|POST /api/contact| S[Express server]
  S -->|validate + rate limit| S
  S -->|append| L[(data/messages.jsonl)]
  S -->|Nodemailer SMTP| G[Gmail]
  G --> A[Author's inbox]
```

## 📁 Project structure

```
ink-and-iris/
├── server.js              Express: serves the built site, handles POST /api/contact
├── package.json           Root scripts (build, start, dev)
├── render.yaml            One-click Render deployment
├── .env.example           Environment template
├── data/                  Backup log of letters (messages.jsonl)
└── client/                React application
    ├── src/
    │   ├── App.jsx            Hash routing + page transitions
    │   ├── pages/             Home, Books, About, Education, Letter
    │   ├── components/        Nav, Footer, Island, Layer, BookDialog, Page
    │   └── data/books.js      Books and social links. Edit content here
    ├── tailwind.config.js     Palette and fonts
    └── vite.config.js         Dev proxy to the API
```

## 🚀 Getting started

**Prerequisites:** Node.js 18 or newer.

```bash
git clone https://github.com/Sishan24/ink-and-iris.git
cd ink-and-iris

npm install          # server dependencies
npm run build        # installs and builds the React client

cp .env.example .env # then add your SMTP_PASS (see below)
npm start
```

Open **http://localhost:3000**.

### Develop with live reload

```bash
npm start              # terminal 1: API on :3000
npm run dev:client     # terminal 2: Vite on :5173 (proxies /api to :3000)
```


## 👩‍💻 Credits

Designed and developed by [Shakti Ishan](https://github.com/Sishan24) for Jaya Roy Chowdhury.

---

<div align="center">

*“Everyone should strive to do better, but one must understand that no one can do better than his/her best.”*

**Jaya Roy Chowdhury**

</div>