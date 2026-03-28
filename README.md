# 🚀 AI-Powered Real-Time Collaborative Workspace

A modern, config-driven frontend platform that enables users to generate, customize, and collaborate on dashboards in real-time using AI.

---

## ✨ Key Features

* 🤖 **AI-Driven Dashboard Generation**

  * Convert prompts into fully functional dashboards (widgets + layout)

* ⚡ **Real-Time Collaboration**

  * Multi-user synchronization using WebSockets
  * Live updates for widgets and layout

* 👥 **User Presence System**

  * Displays active users in real-time
  * Automatically updates on join/leave

* 🎨 **Dynamic Theme Engine**

  * JSON-driven theming
  * Scoped theming using `data-theme`
  * Supports future per-widget overrides

* 🧩 **Layout Engine (Config-Driven)**

  * Layout defined via JSON (`x, y, w, h`)
  * Future-ready for grid → free-flow evolution

* 📊 **Visualization Engine**

  * Dynamic chart rendering using ECharts
  * Config → UI abstraction

---

## 🏗️ Architecture Overview

UI Layer (React / Next.js)
↓
State Layer (Zustand)
↓
Engine Layer

* Layout Engine
* Theme Engine
* Visualization Engine
* AI Engine
  ↓
  Collaboration Layer (WebSockets)
  ↓
  Rendering Layer (Optimized UI)

---

## 🧠 Core Concepts

* **Config-driven UI**: JSON → UI rendering
* **Separation of concerns**: Layout, theme, and visualization are independent
* **Scalable theming**: CSS variables + scoped selectors
* **Real-time sync**: Decoupled collaboration layer

---

## 🛠️ Tech Stack

* **Frontend**: Next.js (React, TypeScript)
* **State Management**: Zustand
* **Charts**: ECharts
* **Realtime**: Socket.io
* **Styling**: Tailwind CSS

---

## 📁 Project Structure

/src
/components
/store
/layout
/theme
/visualization
/ai
/collaboration

---

## ⚙️ Setup & Run

### 1. Install dependencies

```bash
npm install
```

### 2. Start WebSocket server

```bash
node src/server/index.js
```

### 3. Start frontend

```bash
npm run dev
```

---

## 🧪 How to Test

1. Open the app in two browser tabs
2. Click **"Generate Dashboard"**
3. Observe:

   * Real-time sync across tabs
   * Presence updates
   * Layout rendering

---

## 💡 Future Enhancements

* Drag & drop + resize (free-flow layout)
* CRDT-based conflict resolution
* AI-generated themes
* Widget-level theming
* Performance optimization using Web Workers

---

## 🧠 Learnings & Highlights

* Built a **config-driven UI platform** instead of static components
* Designed a **scalable theming system** using CSS variables
* Implemented **real-time collaboration architecture**
* Focused on **performance-aware rendering strategies**

---

## 📌 Author

**Shambhu Patidar**
Lead Software Engineer | Frontend Architect

LinkedIn: https://www.linkedin.com/in/shambhu-patidar-865692a9/

---
