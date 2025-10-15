# TODO List App

A modern task management application built with React, TypeScript, and TailwindCSS.

## Features

- Create tasks with title, description, due date, and priority level
- Track task completion status
- Organize tasks by priority
- Responsive design for all devices

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Language**: TypeScript 5.9.3
- **Build Tool**: Vite 7.1.9
- **Styling**: TailwindCSS 4.1.14
- **Routing**: React Router DOM 7.9.3
- **State Management**: TanStack Query 5.90.2 + Zustand 5.0.8
- **Forms**: React Hook Form 7.63.0 + Zod 4.1.11
- **HTTP Client**: Axios 1.12.2

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Backend API running on http://localhost:3000

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

4. Start the development server:

```bash
npm run dev
```

The application will be available at http://localhost:3001

## Project Structure

```
src/
├── app/              # Application setup and configuration
├── pages/            # Page components and layouts
├── domain/           # Business domain modules
├── core/             # Shared components and utilities
└── assets/           # Static assets and styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

The frontend connects to a REST API backend with the following structure:

- **Public endpoints**: `/api/v1/external/*`
- **Authenticated endpoints**: `/api/v1/internal/*`

API configuration is managed in `src/core/lib/api.ts`.

## Contributing

Please follow the established code structure and naming conventions when adding new features.

## License

MIT