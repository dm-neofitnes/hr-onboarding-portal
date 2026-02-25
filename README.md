# HR Onboarding Portal

A modern, full-stack HR Onboarding Portal built with React, Express, and TypeScript. This application streamlines the employee onboarding process with an intuitive user interface and robust backend infrastructure.

## 🚀 Features

- **Employee Onboarding Management**: Complete onboarding workflow management
- **User Authentication**: OAuth 2.0 and JWT-based authentication
- **Dashboard Analytics**: Real-time analytics with Recharts
- **Document Management**: AWS S3 integration for file storage
- **Responsive UI**: Beautiful, responsive interface with TailwindCSS and Radix UI
- **Type-Safe API**: tRPC for end-to-end type safety
- **Database ORM**: Drizzle ORM with MySQL support
- **Form Validation**: React Hook Form with Zod validation
- **Dark Mode Support**: Next Themes for theme management

## 📋 Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible components
- **React Query** - Data fetching and caching
- **Framer Motion** - Animation library
- **Recharts** - Data visualization

### Backend
- **Express.js** - Web framework
- **tRPC** - Type-safe RPC framework
- **Drizzle ORM** - SQL ORM
- **MySQL** - Database
- **JWT** - Authentication tokens
- **AWS SDK** - S3 integration

### DevTools
- **TypeScript** - Type checking
- **Vitest** - Unit testing
- **Prettier** - Code formatting
- **ESBuild** - JavaScript bundler

## 🛠️ Prerequisites

- **Node.js** 18+ (recommended 20+)
- **pnpm** 10.4.1+ (package manager)
- **MySQL** 8.0+ (database)
- **Git** (version control)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/hr-onboarding-portal.git
   cd hr-onboarding-portal
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   # Application
   VITE_APP_ID=proj_hr_onboarding_001
   VITE_APP_TITLE="HR Onboarding Portal"
   VITE_OAUTH_PORTAL_URL=http://localhost:3000
   
   # Database
   DATABASE_URL=mysql://user:password@localhost:3306/hr_onboarding
   
   # Authentication
   JWT_SECRET=your-secure-jwt-secret-here
   OAUTH_SERVER_URL=http://localhost:3000
   
   # AWS (optional)
   AWS_ACCESS_KEY_ID=your-access-key
   AWS_SECRET_ACCESS_KEY=your-secret-key
   
   # OpenAI (optional)
   OPENAI_API_KEY=your-openai-key
   
   # Server
   PORT=3000
   ```

4. **Setup database**
   ```bash
   pnpm db:push
   ```

## 🚀 Running the Application

### Development Mode
```bash
pnpm dev
```
This starts both the frontend dev server and backend server with hot reload.

### Production Build
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

### Type Checking
```bash
pnpm check
```

### Format Code
```bash
pnpm format
```

### Run Tests
```bash
pnpm test
```

## 📁 Project Structure

```
hr-onboarding-portal/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions
│   │   └── App.tsx        # Main app component
│   ├── index.html         # HTML entry point
│   └── public/            # Static assets
├── server/                # Backend Express server
│   ├── _core/            # Core server functionality
│   │   ├── index.ts      # Server entry point
│   │   ├── trpc.ts       # tRPC setup
│   │   ├── context.ts    # Request context
│   │   ├── oauth.ts      # OAuth integration
│   │   └── ...
│   ├── routers.ts        # API route definitions
│   ├── db.ts             # Database setup
│   └── storage.ts        # File storage setup
├── shared/               # Shared code between client and server
│   ├── types.ts          # Shared TypeScript types
│   └── const.ts          # Shared constants
├── drizzle/              # Database schema and migrations
│   └── schema.ts         # Drizzle ORM schema
├── package.json          # Project dependencies
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── drizzle.config.ts     # Drizzle configuration
```

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_APP_ID` | Application identifier | `proj_hr_onboarding_001` |
| `VITE_APP_TITLE` | Application title | `HR Onboarding Portal` |
| `DATABASE_URL` | MySQL connection string | `mysql://user:pass@localhost:3306/db` |
| `JWT_SECRET` | Secret for JWT signing | `your-secure-secret` |
| `OAUTH_SERVER_URL` | OAuth server URL | `http://localhost:3000` |
| `PORT` | Server port | `3000` |

## 🗄️ Database

The application uses MySQL with Drizzle ORM. The schema is defined in `drizzle/schema.ts`.

### Database Migrations
```bash
# Generate migrations
pnpm db:generate

# Apply migrations
pnpm db:migrate

# Push schema changes
pnpm db:push
```

## 🔌 API Documentation

The API is built with tRPC, providing end-to-end type safety. Access the API at:
- Development: `http://localhost:3000/trpc`
- Production: `https://yourdomain.com/trpc`

## 🚀 Deployment

### Docker Deployment
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm build
CMD ["pnpm", "start"]
```

### Environment Setup for Production
1. Set `NODE_ENV=production`
2. Update all URLs to production domain
3. Use strong JWT_SECRET
4. Configure MySQL with proper backups
5. Set up SSL/TLS certificates
6. Configure AWS credentials for S3

## 🧪 Testing

Run the test suite:
```bash
pnpm test
```

## 📝 Code Style

The project uses Prettier for code formatting. Format code before committing:
```bash
pnpm format
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Change port in .env
PORT=3001
```

### Database Connection Error
```bash
# Verify MySQL is running and connection string is correct
mysql -u user -p -h localhost
```

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### TypeScript Errors
```bash
# Run type check
pnpm check
```

## 📞 Support

For issues and questions, please open an issue on GitHub or contact the development team.

## 🔄 Version History

- **v1.0.0** - Initial release

---

**Built with ❤️ by the HR Team**
