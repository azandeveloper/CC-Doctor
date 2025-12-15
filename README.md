# Buzzly - Video Platform Monorepo

A production-ready monorepo for Buzzly, a modern video sharing platform built with Next.js, NestJS, and Prisma.

## 🚀 Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend**: NestJS + TypeScript + Prisma ORM
- **Database**: PostgreSQL with Prisma
- **Cache/Queue**: Redis + Bull Queue
- **Storage**: S3/MinIO for video files
- **Development**: Docker Compose for local services
- **Package Manager**: pnpm (with workspaces)

## 📁 Project Structure

```
buzzly-monorepo/
├── apps/
│   ├── web/                 # Next.js frontend application
│   │   ├── src/
│   │   │   ├── app/         # Next.js App Router pages
│   │   │   ├── components/  # React components
│   │   │   ├── lib/         # Utility functions
│   │   │   ├── hooks/       # Custom React hooks
│   │   │   └── types/       # TypeScript types
│   │   ├── package.json
│   │   ├── next.config.js
│   │   ├── tailwind.config.js
│   │   └── tsconfig.json
│   └── api/                 # NestJS backend application
│       ├── src/
│       │   ├── auth/        # Authentication module
│       │   ├── users/       # User management
│       │   ├── videos/      # Video operations
│       │   ├── comments/    # Comment system
│       │   ├── likes/       # Like/unlike functionality
│       │   ├── follows/     # Follow system
│       │   ├── notifications/ # Notification system
│       │   ├── moderation/  # Content moderation
│       │   ├── analytics/   # Analytics & metrics
│       │   ├── storage/     # File storage (S3/MinIO)
│       │   ├── prisma/      # Prisma service
│       │   ├── config/      # Configuration
│       │   └── main.ts      # Application entry point
│       ├── prisma/
│       │   ├── schema.prisma # Database schema
│       │   └── migrations/   # Database migrations
│       ├── package.json
│       └── tsconfig.json
├── packages/
│   └── shared/              # Shared types, constants, utilities
│       ├── src/
│       │   ├── types.ts     # TypeScript interfaces
│       │   ├── constants.ts # Application constants
│       │   ├── utils.ts     # Shared utilities
│       │   └── index.ts     # Main exports
│       ├── package.json
│       └── tsconfig.json
├── docker-compose.dev.yml   # Development Docker services
├── docker-compose.prod.yml  # Production Docker setup
├── .env.example             # Environment variables template
├── .gitignore
├── .eslintrc.js            # ESLint configuration
├── .prettierrc.js          # Prettier configuration
├── .commitlintrc.js        # Commit message linting
├── tsconfig.json           # Root TypeScript configuration
└── package.json            # Root package.json
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18.17.0 or higher
- pnpm 8.0.0 or higher
- Docker and Docker Compose (for local development services)

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd buzzly-monorepo

# Install dependencies for all packages
pnpm install
```

### 2. Environment Setup

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` and configure the following variables:

```env
# Database Configuration
DATABASE_URL="postgresql://buzzly_user:buzzly_password@localhost:5432/buzzly_db?schema=public"

# Redis Configuration  
REDIS_URL="redis://localhost:6379"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Video Processing Worker
VIDEO_WORKER_ENABLED="true"
VIDEO_WORKER_CONCURRENCY="3"

# S3/MinIO Storage Configuration
S3_ENDPOINT="http://localhost:9000"
S3_REGION="us-east-1"
S3_BUCKET="buzzly-videos"
S3_ACCESS_KEY_ID="minioadmin"
S3_SECRET_ACCESS_KEY="minioadmin"
S3_FORCE_PATH_STYLE="true"

# Application URLs
WEB_URL="http://localhost:3000"
API_URL="http://localhost:4000"
API_PREFIX="/api/v1"
```

### 3. Start Development Services

Start PostgreSQL, Redis, and MinIO using Docker Compose:

```bash
pnpm docker:dev
```

This will start:
- PostgreSQL on `localhost:5432`
- Redis on `localhost:6379`
- MinIO (S3-compatible storage) on `localhost:9000`

### 4. Database Setup

Initialize the database and run migrations:

```bash
# Generate Prisma client
pnpm prisma:generate

# Run database migrations
pnpm migrate:dev

# (Optional) Seed the database with sample data
pnpm db:seed
```

### 5. Start Development Servers

Start both the API and web applications with hot reload:

```bash
pnpm dev
```

This will start:
- **API**: http://localhost:4000 (NestJS with hot reload)
- **Web**: http://localhost:3000 (Next.js with hot reload)
- **API Documentation**: http://localhost:4000/docs (Swagger UI)

## 🧪 Available Scripts

### Development

```bash
# Start all applications in development mode
pnpm dev

# Start individual applications
pnpm --filter @buzzly/web dev      # Next.js frontend only
pnpm --filter @buzzly/api dev      # NestJS backend only

# Start Docker services for development
pnpm docker:dev

# Stop Docker services
pnpm docker:dev:down
```

### Database Operations

```bash
# Generate Prisma client
pnpm prisma:generate

# Create and run new migration
pnpm migrate:dev

# Deploy migrations to production database
pnpm migrate:deploy

# Push schema changes (development only)
pnpm db:push

# Seed database with sample data
pnpm db:seed

# Open Prisma Studio (database GUI)
pnpm --filter @buzzly/api prisma:studio
```

### Building & Testing

```bash
# Build all applications
pnpm build

# Build individual applications
pnpm --filter @buzzly/web build
pnpm --filter @buzzly/api build

# Run linting
pnpm lint

# Fix linting issues
pnpm lint:fix

# Run type checking
pnpm typecheck

# Run tests
pnpm test

# Run e2e tests (web only)
pnpm test:e2e
```

### Code Quality

```bash
# Format code with Prettier
pnpm format

# Run linting with auto-fix
pnpm lint:fix

# Clean build artifacts
pnpm clean
```

## 🐳 Docker Development

### Development Environment

Start all services including databases:

```bash
pnpm docker:dev
```

Access services:
- **PostgreSQL**: `localhost:5432`
- **Redis**: `localhost:6379`
- **MinIO Console**: `http://localhost:9001` (login: `minioadmin`/`minioadmin`)

### Production Environment

```bash
pnpm docker:prod
```

Build production images and start services.

## 📚 API Documentation

When the API is running, visit http://localhost:4000/docs for interactive Swagger documentation.

## 🗃️ Database Schema

The database includes the following main entities:

- **Users**: User accounts with profiles and authentication
- **Videos**: Video metadata, processing status, and settings
- **Comments**: Video comments with threading support
- **Likes**: User likes on videos and comments
- **Follows**: User follow relationships
- **Notifications**: System and user notifications
- **ModerationFlags**: Content moderation system
- **VideoInteractions**: Analytics tracking (views, shares, etc.)

## 🔧 Configuration

### Shared Package (`@buzzly/shared`)

Contains shared TypeScript types, constants, and utilities:

```typescript
// Use shared types
import { User, Video, ApiResponse } from '@buzzly/shared';

// Use shared constants
import { PLATFORM_CONFIG, ERROR_CODES } from '@buzzly/shared';

// Use shared utilities
import { generateId, formatFileSize } from '@buzzly/shared';
```

### Path Aliases

Configure in both apps via `tsconfig.json`:

```json
{
  "paths": {
    "@buzzly/*": ["src/*"],
    "@buzzly/shared": ["../../packages/shared/src"],
    "@buzzly/shared/*": ["../../packages/shared/src/*"]
  }
}
```

## 🚀 Deployment

### Environment Variables

Configure production environment variables:

```env
# Production Database
DATABASE_URL="postgresql://user:pass@prod-db:5432/buzzly"

# Production Redis
REDIS_URL="redis://prod-redis:6379"

# Production Storage (AWS S3)
S3_ENDPOINT="https://s3.amazonaws.com"
S3_REGION="us-east-1"
S3_BUCKET="your-production-bucket"
S3_ACCESS_KEY_ID="your-aws-key"
S3_SECRET_ACCESS_KEY="your-aws-secret"

# Production JWT
JWT_SECRET="your-production-jwt-secret"

# Production URLs
WEB_URL="https://your-domain.com"
API_URL="https://api.your-domain.com"
```

### Build and Deploy

```bash
# Build all applications
pnpm build

# Build and deploy with Docker
pnpm docker:prod
```

## 🧪 Testing

### Unit Tests
```bash
# Run all tests
pnpm test

# Run tests for specific package
pnpm --filter @buzzly/api test
pnpm --filter @buzzly/web test
```

### End-to-End Tests
```bash
# Run e2e tests
pnpm test:e2e
```

## 📝 Commit Conventions

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat: add video upload functionality"
git commit -m "fix: resolve user authentication issue"
git commit -m "docs: update API documentation"
git commit -m "chore: update dependencies"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and commit: `git commit -m 'feat: add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process using port 3000 or 4000
lsof -ti:3000 | xargs kill -9
lsof -ti:4000 | xargs kill -9
```

**Database connection issues:**
```bash
# Restart Docker services
pnpm docker:dev:down
pnpm docker:dev
```

**Prisma issues:**
```bash
# Reset database
pnpm --filter @buzzly/api prisma migrate reset
```

**Build issues:**
```bash
# Clean and rebuild
pnpm clean
pnpm install
pnpm build
```

### Getting Help

- Check the [GitHub Issues](issues) for known problems
- Review the [API Documentation](http://localhost:4000/docs)
- Check Docker logs: `docker logs <container-name>`

---

Built with ❤️ using Next.js, NestJS, and modern web technologies.
