# 🏮 Yokai Monitoring Dashboard

Real-time yokai (spirit) tracking and capture system built with Next.js.

## 🚀 Quick Start with Docker

```bash
docker-compose up
```

The application will be available at http://localhost:3000

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Architecture**: Feature Sliced Design (FSD)
- **State Management**: TanStack Query
- **Styling**: SCSS Modules
- **Validation**: Zod
- **DevOps**: Docker Compose

## 📋 Features

- ✅ Real-time yokai monitoring
- ✅ Optimistic updates with rollback
- ✅ Server-Sent Events for live updates
- ✅ 30% capture failure simulation
- ✅ Responsive design
- ✅ Type-safe API with Zod validation

## 🏗 Project Structure

```
src/
├── app/          # Next.js App Router
├── shared/       # Shared utilities, UI, types
├── entities/     # Business entities (yokai)
├── features/     # User features (capture)
└── widgets/      # Composite components (dashboard)