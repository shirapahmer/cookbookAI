# Deployment Guide

This guide covers deploying your CookbookAI application to the web.

## ⚠️ Important: Database Migration

**SQLite won't work on most hosting platforms.** You'll need to switch to a hosted database like PostgreSQL for production.

## Option 1: Vercel (Recommended - Easiest)

Vercel is made by the Next.js team and offers the easiest deployment experience.

### Prerequisites
1. A GitHub account
2. A free PostgreSQL database (we'll use [Neon](https://neon.tech) or [Supabase](https://supabase.com))

### Step 1: Set Up PostgreSQL Database

**Using Neon (Free):**
1. Go to https://neon.tech and sign up
2. Create a new project
3. Copy your connection string (looks like: `postgresql://user:password@host/dbname`)

**Using Supabase (Free):**
1. Go to https://supabase.com and sign up
2. Create a new project
3. Go to Settings > Database
4. Copy your connection string

### Step 2: Update Prisma Schema

Update `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"  // Changed from "sqlite"
  url      = env("DATABASE_URL")
}
```

Then run:
```bash
npx prisma generate
npx prisma db push
```

### Step 3: Push Code to GitHub

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Create a repository on GitHub, then:
git remote add origin https://github.com/yourusername/cookbookAI.git
git push -u origin main
```

### Step 4: Deploy to Vercel

1. Go to https://vercel.com and sign up with GitHub
2. Click "New Project"
3. Import your GitHub repository
4. Configure environment variables:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `NEXTAUTH_URL` - Your Vercel URL (e.g., `https://your-app.vercel.app`)
   - `NEXTAUTH_SECRET` - Your secret key (same one from .env)
5. Click "Deploy"

Vercel will automatically:
- Build your app
- Deploy it
- Give you a URL like `https://your-app.vercel.app`

### Step 5: Update NEXTAUTH_URL

After deployment, update the `NEXTAUTH_URL` in Vercel's environment variables to your actual Vercel URL.

---

## Option 2: Railway

Railway is great for full-stack apps with databases.

### Steps:
1. Go to https://railway.app and sign up
2. Click "New Project" > "Deploy from GitHub repo"
3. Add a PostgreSQL database service
4. Set environment variables:
   - `DATABASE_URL` - Railway provides this automatically
   - `NEXTAUTH_URL` - Your Railway URL
   - `NEXTAUTH_SECRET` - Your secret key
5. Deploy!

Railway will automatically detect Next.js and deploy it.

---

## Option 3: Render

Similar to Railway, good for full-stack apps.

### Steps:
1. Go to https://render.com and sign up
2. Create a new "Web Service"
3. Connect your GitHub repository
4. Add a PostgreSQL database
5. Set environment variables
6. Deploy!

---

## Option 4: Self-Hosting on VPS

If you want to host it yourself on a VPS (DigitalOcean, Linode, etc.):

### Requirements:
- Ubuntu/Debian server
- Node.js 18+ installed
- PostgreSQL installed
- Domain name (optional but recommended)

### Steps:

1. **Install dependencies on server:**
```bash
sudo apt update
sudo apt install nodejs npm postgresql -y
```

2. **Set up PostgreSQL:**
```bash
sudo -u postgres createdb cookbookai
sudo -u postgres psql -c "CREATE USER cookbookuser WITH PASSWORD 'yourpassword';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE cookbookai TO cookbookuser;"
```

3. **Clone and set up your app:**
```bash
git clone https://github.com/yourusername/cookbookAI.git
cd cookbookAI
npm install
```

4. **Create .env file:**
```bash
DATABASE_URL="postgresql://cookbookuser:yourpassword@localhost/cookbookai"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-secret-key"
```

5. **Build and run:**
```bash
npx prisma generate
npx prisma db push
npm run build
npm start
```

6. **Use PM2 for process management:**
```bash
npm install -g pm2
pm2 start npm --name "cookbookai" -- start
pm2 save
pm2 startup
```

7. **Set up Nginx reverse proxy (optional but recommended):**
```bash
sudo apt install nginx
# Configure nginx to proxy to localhost:3000
```

---

## Environment Variables for Production

Make sure to set these in your hosting platform:

- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_URL` - Your production URL (e.g., `https://your-app.vercel.app`)
- `NEXTAUTH_SECRET` - A secure random string (generate with `openssl rand -base64 32`)

---

## Post-Deployment Checklist

- [ ] Database migrated from SQLite to PostgreSQL
- [ ] Environment variables set correctly
- [ ] NEXTAUTH_URL points to production URL
- [ ] Test user registration and login
- [ ] Test recipe creation
- [ ] Test recipe scraping
- [ ] Verify HTTPS is working (most platforms provide this automatically)

---

## Troubleshooting

### Database Connection Issues
- Verify your DATABASE_URL is correct
- Check if your database allows connections from your hosting platform
- For Neon/Supabase, you may need to allow connections from Vercel's IPs

### Authentication Not Working
- Ensure NEXTAUTH_URL matches your production URL exactly
- Check that NEXTAUTH_SECRET is set
- Clear browser cookies and try again

### Build Errors
- Make sure all dependencies are in `package.json`
- Check that Prisma Client is generated (`npx prisma generate`)
- Review build logs in your hosting platform's dashboard

---

## Recommended: Vercel + Neon

The easiest combination:
- **Vercel**: Free hosting, automatic deployments, great Next.js support
- **Neon**: Free PostgreSQL database, serverless, easy to set up

This combination gives you a production-ready app with minimal setup!

