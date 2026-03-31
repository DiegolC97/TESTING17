# TEST2

A modern web application built with Next.js, TypeScript, and PostgreSQL.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **PostgreSQL** database with Prisma ORM
- **Tailwind CSS** for styling
- **ESLint & Prettier** for code formatting
- API routes for backend functionality
- Responsive design

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 18 or higher)
- PostgreSQL database
- npm or yarn package manager

## Getting Started

### 1. Clone and Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Environment Setup

Copy the example environment file and configure your database:

```bash
cp .env.example .env
```

Update the `.env` file with your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/test2"
```

### 3. Database Setup

Generate Prisma client:

```bash
npm run db:generate
```

Push the database schema:

```bash
npm run db:push
```

Seed the database with sample data:

```bash
npm run db:seed
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run type-check` - Run TypeScript type checking
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Create and run database migrations
- `npm run db:studio` - Open Prisma Studio (database GUI)
- `npm run db:seed` - Seed the database with sample data

## Project Structure

```
├── prisma/              # Database schema and migrations
├── src/
│   ├── app/            # Next.js 14 App Router
│   ├── components/     # Reusable UI components
│   ├── lib/           # Utility functions and configurations
│   └── types/         # TypeScript type definitions
├── public/            # Static files
└── ...config files
```

## API Routes

- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user

## Database Schema

The application includes two main models:

- **User**: Contains user information and relationships to posts
- **Post**: Blog posts with author relationships

## Technologies Used

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS
- **Linting**: ESLint + Prettier
- **Package Manager**: npm

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.