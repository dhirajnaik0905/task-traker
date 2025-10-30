# Task Tracker (full-stack test project)

## Overview
Simple task tracker demonstrating a Node.js + Express backend and a React + Vite TypeScript frontend. Includes a rule-based Insights endpoint that generates a human-readable workload summary.

## Tech stack
- Backend: Node.js, Express, better-sqlite3
- Frontend: React (Vite) + TypeScript
- DB: SQLite (single-file `task_tracker.db`)

## Setup

### Backend
```bash
cd backend
npm install
# start server
npm run start
# or for development with auto restart
npm run dev
