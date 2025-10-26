# Ticketly — Twig.js + Tailwind v4 (Server-rendered)

A modern, server-rendered ticket management application built with Node.js, Express, Twig.js templating engine, and Tailwind CSS v4. This repository is the Twig.js edition of Ticketly — a lightweight, easy-to-extend starter for building internal ticketing / issue-tracking tools.

---

## Project Overview

Ticketly (Twig Edition) is a server-rendered application that demonstrates a full ticket CRUD lifecycle with session-based authentication. It's intended as a starter template for small teams or internal tools where server-side rendering, simplicity, and fast onboarding are priorities.

Key goals:
- Provide an easy-to-follow structure for server-side HTML rendering with Twig.js
- Ship with Tailwind CSS v4 pre-configured (Vite used for CSS builds)
- Demonstrate common patterns: authentication, protected routes, in-memory storage (replaceable with a real DB), toasts, and a responsive UI with dark glassmorphism styling

---

## Features

- User authentication (session-based)
- Protected dashboard routes
- Create / Read / Update / Delete tickets
- Ticket statuses (Open, In Progress, Closed)
- Priority levels (Low, Medium, High)
- Dashboard statistics and simple analytics
- Server-side toast notifications surfaced via client JS
- Responsive and accessible UI, dark theme with glassmorphism
- Tailwind v4 customizations ready to be extended

---

## Tech Stack

- Node.js (>=16)
- Express.js
- Twig.js (server templating)
- Tailwind CSS v4 (utility CSS)
- Vite (CSS build / watcher)
- express-session (sessions)
- In-memory storage (mock database) — meant to be swapped for a real DB in production

---

## Project Structure

ticketly-twig/
- server/
  - server.js              — Express server and app config
  - routes/
    - index.js             — landing route
    - auth.js              — login / signup / logout
    - dashboard.js         — ticket routes (CRUD)
  - middleware/
    - auth.js              — route protection
  - utils/
    - storage.js           — in-memory data store (replace this)
- views/
  - layouts/base.twig
  - partials/*             — header, footer, toast, modal components
  - components/*           — ticket card, forms, lists
  - pages/*                — landing, login, signup, dashboard
  - errors/404.twig
- public/
  - css/main.css           — compiled Tailwind output
  - js/*.js                — main client JS, toasts, dashboard logic
- src/styles/input.css     — Tailwind input file
- package.json

