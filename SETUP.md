# Setup Instructions

Follow these steps to get your CookbookAI application running:

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="LmWUNMWWUAq+fDCNRpbCA15bW3YtB+IR+yK2qkHSiec="
```

**Important:** Generate a secure random secret for `NEXTAUTH_SECRET`. You can use:
- Online: https://generate-secret.vercel.app/32
- Command line: `openssl rand -base64 32` (on Mac/Linux) or `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` (on Windows)

## Step 3: Initialize Database

```bash
npx prisma generate
npx prisma db push
```

This will:
- Generate the Prisma Client
- Create the SQLite database file
- Set up all the tables (User, Recipe, Category, RecipeCategory)

## Step 4: Start the Development Server

```bash
npm run dev
```
The application will be available at [http://localhost:3000](http://localhost:3000)

## Step 5: Create Your First Account

1. Navigate to http://localhost:3000
2. Click "Sign Up"
3. Enter your email and password
4. Sign in with your new account
5. Start adding recipes!

## Troubleshooting

### Database Issues
If you encounter database errors:
```bash
# Delete the database and recreate it
rm prisma/dev.db
npx prisma db push
```

### Port Already in Use
If port 3000 is already in use:
```bash
# Use a different port
npm run dev -- -p 3001
```

### TypeScript Errors
If you see TypeScript errors:
```bash
# Regenerate Prisma client
npx prisma generate
```

## Next Steps

- Add your first recipe manually
- Try scraping a recipe from a food blog URL
- Organize recipes with categories
- Add notes to your favorite recipes

Enjoy cooking! 🍳

