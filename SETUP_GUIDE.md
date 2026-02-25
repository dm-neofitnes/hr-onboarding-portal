# HR Onboarding Portal - Setup Guide

This guide will help you get the HR Onboarding Portal up and running on your local machine and deploy it to GitHub.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 20.x or higher
- **pnpm** 10.4.1 or higher
- **MySQL** 8.0 or higher
- **Git** 2.30 or higher
- **Docker** (optional, for containerized deployment)

### Verify Installations

```bash
node --version      # Should be v20.x or higher
pnpm --version      # Should be 10.4.1 or higher
mysql --version     # Should be 8.0 or higher
git --version       # Should be 2.30 or higher
```

## 🚀 Quick Start (Local Development)

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/hr-onboarding-portal.git
cd hr-onboarding-portal
```

### Step 2: Install Dependencies

```bash
pnpm install
```

This will install all required dependencies using pnpm.

### Step 3: Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Application Configuration
VITE_APP_ID=proj_hr_onboarding_001
VITE_APP_TITLE="HR Onboarding Portal"
VITE_OAUTH_PORTAL_URL=http://localhost:3000

# Database Configuration
DATABASE_URL=mysql://root:password@localhost:3306/hr_onboarding

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this
OAUTH_SERVER_URL=http://localhost:3000

# Server
PORT=3000

# Optional: AWS S3 Configuration
# AWS_ACCESS_KEY_ID=your-access-key
# AWS_SECRET_ACCESS_KEY=your-secret-key

# Optional: OpenAI Configuration
# OPENAI_API_KEY=your-openai-key
```

### Step 4: Setup Database

Ensure MySQL is running, then:

```bash
pnpm db:push
```

This will create the database schema and tables.

### Step 5: Start Development Server

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## 🐳 Docker Setup (Recommended for Production)

### Using Docker Compose

```bash
docker-compose up -d
```

This will:
1. Start a MySQL database container
2. Build and start the application container
3. Automatically initialize the database

Access the application at `http://localhost:3000`

### View Logs

```bash
docker-compose logs -f app
```

### Stop Services

```bash
docker-compose down
```

## 📦 Build for Production

### Build the Application

```bash
pnpm build
```

This creates optimized production builds in the `dist/` directory.

### Start Production Server

```bash
pnpm start
```

## 🔧 Available Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server with hot reload |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm check` | Run TypeScript type checking |
| `pnpm format` | Format code with Prettier |
| `pnpm test` | Run test suite |
| `pnpm db:push` | Apply database schema changes |
| `pnpm db:generate` | Generate database migrations |

## 🚀 Pushing to GitHub

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `hr-onboarding-portal`
3. Do NOT initialize with README (we have one)

### Step 2: Add Remote and Push

```bash
# Add GitHub remote
git remote add origin https://github.com/yourusername/hr-onboarding-portal.git

# Rename branch to main (optional)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 3: Verify on GitHub

Visit `https://github.com/yourusername/hr-onboarding-portal` to verify the repository is created and contains your code.

## 🔐 GitHub Secrets (for CI/CD)

If you want to enable automated deployments, add these secrets to your GitHub repository:

1. Go to Settings → Secrets and variables → Actions
2. Add the following secrets:

```
DATABASE_URL=mysql://user:password@host:3306/db
JWT_SECRET=your-jwt-secret
OPENAI_API_KEY=your-openai-key (optional)
```

## 🧪 Testing

Run the test suite:

```bash
pnpm test
```

## 📝 Code Quality

### Type Checking

```bash
pnpm check
```

### Code Formatting

```bash
pnpm format
```

## 🆘 Troubleshooting

### Port 3000 Already in Use

```bash
# Change port in .env
PORT=3001

# Or kill the process using port 3000
lsof -ti:3000 | xargs kill -9
```

### MySQL Connection Error

```bash
# Verify MySQL is running
mysql -u root -p

# Check connection string in .env
DATABASE_URL=mysql://root:password@localhost:3306/hr_onboarding
```

### Dependencies Installation Failed

```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Build Fails with TypeScript Errors

```bash
# Check for type errors
pnpm check

# Fix formatting issues
pnpm format
```

### Docker Issues

```bash
# Remove all containers and volumes
docker-compose down -v

# Rebuild and start
docker-compose up -d --build
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [tRPC Documentation](https://trpc.io)
- [Drizzle ORM Docs](https://orm.drizzle.team)
- [TailwindCSS Docs](https://tailwindcss.com)

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on how to contribute to this project.

## 📄 License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.

## 📞 Support

For issues and questions:
1. Check existing GitHub issues
2. Create a new issue with detailed information
3. Contact the development team

---

**Happy coding! 🎉**
