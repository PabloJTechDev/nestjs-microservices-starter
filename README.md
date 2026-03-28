# NestJS Microservices Starter

A production-ready microservices architecture template built with NestJS, featuring an API Gateway pattern, JWT authentication, and inter-service communication via TCP.

## 🏗️ Architecture

```
                    ┌──────────────────┐
                    │   API Gateway    │
                    │   (Port 3000)    │
                    └────┬────────┬────┘
                         │        │
              TCP :3001  │        │  TCP :3002
                         │        │
                ┌────────▼──┐  ┌──▼────────┐
                │   Auth    │  │   Users   │
                │  Service  │  │  Service  │
                └───────────┘  └───────────┘
```

- **API Gateway** — Public-facing REST API + GraphQL. Routes requests to internal microservices.
- **Auth Service** — Handles authentication, JWT token generation and validation.
- **Users Service** — User CRUD operations and profile management.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose (optional)

### Option 1: Docker (recommended)

```bash
docker-compose up
```

All 3 services start automatically. API available at `http://localhost:3000`.

### Option 2: Manual

```bash
# Install dependencies for all services
npm run install:all

# Start all services in development mode
npm run dev
```

### Option 3: Individual services

```bash
# Terminal 1 - Auth Service
cd auth-service && npm install && npm run start:dev

# Terminal 2 - Users Service
cd users-service && npm install && npm run start:dev

# Terminal 3 - API Gateway
cd api-gateway && npm install && npm run start:dev
```

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and get JWT token |
| GET | `/auth/profile` | Get current user profile (requires JWT) |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | List all users (requires JWT) |
| GET | `/users/:id` | Get user by ID (requires JWT) |
| PATCH | `/users/:id` | Update user (requires JWT) |
| DELETE | `/users/:id` | Delete user (requires JWT) |

## 🧪 Testing

```bash
# Run tests for all services
npm run test:all

# Run tests for specific service
cd api-gateway && npm run test
cd auth-service && npm run test
cd users-service && npm run test
```

## 📂 Project Structure

```
nestjs-microservices-starter/
├── api-gateway/            # Public API (REST + GraphQL)
│   └── src/
│       ├── modules/
│       │   ├── auth/       # Auth proxy module
│       │   └── users/      # Users proxy module
│       ├── common/         # Guards, filters, interceptors
│       └── config/         # Environment configuration
├── auth-service/           # Authentication microservice
│   └── src/
│       ├── modules/
│       │   └── auth/       # JWT, bcrypt, token management
│       └── config/
├── users-service/          # Users microservice
│   └── src/
│       ├── modules/
│       │   └── users/      # User CRUD, in-memory store
│       └── config/
├── docker-compose.yml
├── .env.example
└── README.md
```

## ⚙️ Configuration

Copy `.env.example` to `.env` and adjust as needed:

```bash
cp .env.example .env
```

| Variable | Default | Description |
|----------|---------|-------------|
| `GATEWAY_PORT` | `3000` | API Gateway port |
| `AUTH_SERVICE_HOST` | `localhost` | Auth service host |
| `AUTH_SERVICE_PORT` | `3001` | Auth service TCP port |
| `USERS_SERVICE_HOST` | `localhost` | Users service host |
| `USERS_SERVICE_PORT` | `3002` | Users service TCP port |
| `JWT_SECRET` | `your-secret-key` | JWT signing secret |
| `JWT_EXPIRATION` | `3600s` | JWT expiration time |

## 🐳 Docker

```bash
# Build and start all services
docker-compose up --build

# Stop services
docker-compose down

# View logs
docker-compose logs -f api-gateway
```

## 🛠️ Tech Stack

- **NestJS** — Progressive Node.js framework
- **TypeScript** — Type-safe development
- **JWT** — JSON Web Tokens for authentication
- **bcrypt** — Password hashing
- **TCP Transport** — Inter-service communication
- **Docker** — Containerization
- **class-validator** — Request validation

## 📝 Notes

- This starter uses **in-memory storage** for simplicity. Replace with your preferred database (MongoDB, PostgreSQL, etc.) for production.
- TCP transport can be swapped for Redis, RabbitMQ, Kafka, or gRPC depending on your needs.
- The architecture follows the **API Gateway pattern** — all external requests go through the gateway.

## 📄 License

MIT

## 👤 Author

**Pablo Valverde** — [pablov.dev](https://pablov.dev)
