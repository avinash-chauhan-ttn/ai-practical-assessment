# Candidate Information

Name: Avinash Chauhan / Role: Software Engineer / Primary Technology Stack: React, Node.js

Primary AI Tool Used: Cursor / Project Option Selected: Support Ticket Management System

Assessment Start Date: 2026-07-30 / Submission Date: _TBD_

## Project Summary

A full-stack Support Ticket Management System with React frontend, Express API, SQLite persistence, **Zod** validation, **Axios** HTTP client, **Vitest** tests, and ESLint.

## Tools Used

- **Cursor** — primary AI assistant for planning, implementation, testing, and documentation
- **Node.js 22** — backend runtime with built-in SQLite (`node:sqlite`)
- **Express** — REST API
- **Zod** — request validation (DTO source of truth in `schemas.js`)
- **React + Vite** — frontend SPA
- **Axios** — API client
- **Vitest + supertest** — unit and integration tests
- **ESLint** — linting (backend + frontend)

## Setup Summary

```bash
npm install
cd src/frontend && npm install && cd ../..
npm run db:setup
npm run dev          # starts API (3001) and frontend (5173)
npm test             # Vitest (27 tests)
npm run lint         # ESLint
```
