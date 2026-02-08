# CookbookAI - Online Recipe Keeper

A modern, full-featured recipe management application where users can save, organize, and manage their favorite recipes.

## Features

- 🔐 **User Authentication** - Secure login and registration system
- 📝 **Manual Recipe Entry** - Add recipes by typing in ingredients and instructions
- 🔗 **URL Recipe Scraping** - Automatically extract recipes from food blogs and websites
- 🏷️ **Recipe Categorization** - Tag recipes with categories (breakfast, lunch, dinner, chicken/meat, dairy, pasta, dessert, vegetables, sides)
- 📝 **Personal Notes** - Add custom notes to each recipe
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 👥 **Multi-User Support** - Each user has their own private recipe collection

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Prisma** - Database ORM
- **SQLite** - Database (easy to switch to PostgreSQL for production)
- **NextAuth.js** - Authentication
- **Tailwind CSS** - Styling
- **Cheerio** - Web scraping

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and set:
- `DATABASE_URL="file:./dev.db"` (or your database URL)
- `NEXTAUTH_URL="http://localhost:3000"`
- `NEXTAUTH_SECRET` - Generate a random secret (you can use `openssl rand -base64 32`)

3. Initialize the database:
```bash
npx prisma generate
npx prisma db push
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Creating an Account
1. Click "Sign Up" on the homepage
2. Enter your email and password
3. Sign in with your credentials

### Adding Recipes

**Manual Entry:**
1. Click "+ New Recipe" or "Add Recipe"
2. Select "Manual Entry" mode
3. Fill in the recipe title, ingredients, and instructions
4. Add categories and notes (optional)
5. Click "Save Recipe"

**From URL:**
1. Click "+ New Recipe"
2. Select "From URL" mode
3. Paste the recipe URL
4. Click "Scrape" to extract recipe data
5. Review and edit the scraped data
6. Add categories and notes
7. Click "Save Recipe"

### Managing Recipes
- View all recipes on the main recipes page
- Filter by category using the dropdown
- Click "View" to see full recipe details
- Click "Edit" to modify a recipe
- Click "Delete" to remove a recipe

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── auth/             # Authentication pages
│   ├── recipes/          # Recipe pages
│   └── layout.tsx        # Root layout
├── components/           # React components
├── lib/                  # Utility functions
├── prisma/              # Database schema
└── types/               # TypeScript definitions
```

## Database Schema

- **User** - User accounts
- **Recipe** - Recipe data (title, ingredients, instructions, notes, source URL)
- **Category** - Recipe categories
- **RecipeCategory** - Many-to-many relationship between recipes and categories

## Notes

- The web scraper works with most common recipe websites, but may need adjustments for specific sites
- For production, consider switching to PostgreSQL and adding proper error handling and rate limiting
- The scraper respects robots.txt and uses appropriate headers, but always check website terms of service

## License

MIT

