# TODO List Backend API

Backend REST API for TODO List system built with Node.js, Express, TypeScript, and SQL Server.

## Features

- RESTful API architecture
- TypeScript for type safety
- SQL Server database integration
- Zod validation
- Express middleware
- API versioning
- Comprehensive error handling
- Test infrastructure

## Prerequisites

- Node.js 18+ 
- SQL Server 2019+
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Copy `.env.example` to `.env` and configure:
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials

## Development

Start development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## Building

Build for production:
```bash
npm run build
```

## Running Production

Start production server:
```bash
npm start
```

## Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Generate coverage report:
```bash
npm run test:coverage
```

## Linting

Run linter:
```bash
npm run lint
```

Fix linting issues:
```bash
npm run lint:fix
```

## API Structure

```
/api/v1/external/...  - Public endpoints
/api/v1/internal/...  - Authenticated endpoints
/health               - Health check endpoint
```

## Project Structure

```
src/
├── api/              # API controllers
├── routes/           # Route definitions
├── middleware/       # Express middleware
├── services/         # Business logic
├── utils/            # Utility functions
├── constants/        # Application constants
├── instances/        # Service instances
├── tests/            # Global test utilities
├── config/           # Configuration
└── server.ts         # Application entry point
```

## Environment Variables

See `.env.example` for all available configuration options.

## License

ISC