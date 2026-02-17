# AI Recruiting Platform - Quick Start

You are currently in the project root folder. The application code is located in the `ai-recruiting-platform` subdirectory.

## How to Start

1. **Navigate to the project directory**:
   ```powershell
   cd ai-recruiting-platform
   ```

2. **Install Dependencies**:
   ```powershell
   npm install
   ```

3. **Configure## Database Setup
The project now uses **SQLite** for development by default (stored in `dev.db`). No external database installation is required for local development.

To deploy to production, you can switch back to PostgreSQL by updating the `DATABASE_URL` in `.env` and changing the provider in `prisma/schema.prisma`.postgresql://user:password@localhost:5432/mydb?schema=public`

4. **Run the App**:
   ```powershell
   npx prisma generate
   npm run dev
   ```

## Troubleshooting
- If `npm run build` fails, check that your `DATABASE_URL` is correct and the database is running.
- Use `npm run dev` for local development.
