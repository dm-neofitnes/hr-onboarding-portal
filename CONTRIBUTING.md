# Contributing to HR Onboarding Portal

Thank you for your interest in contributing to the HR Onboarding Portal! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

Be respectful, inclusive, and professional in all interactions with the community.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/yourusername/hr-onboarding-portal.git
   cd hr-onboarding-portal
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/original/hr-onboarding-portal.git
   ```
4. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Setup

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Setup environment**:
   ```bash
   cp .env.example .env
   ```

3. **Start development server**:
   ```bash
   pnpm dev
   ```

## Making Changes

### Code Style

- Follow the existing code style and conventions
- Use TypeScript for all new code
- Run formatter before committing:
  ```bash
  pnpm format
  ```

### Commit Messages

Use clear, descriptive commit messages:
- `feat: add new feature`
- `fix: resolve bug`
- `docs: update documentation`
- `refactor: improve code structure`
- `test: add test cases`
- `chore: update dependencies`

### Testing

- Write tests for new features
- Ensure all tests pass:
  ```bash
  pnpm test
  ```
- Check test coverage

### Type Safety

- Ensure TypeScript compilation passes:
  ```bash
  pnpm check
  ```
- Add proper type annotations
- Avoid using `any` type

## Submitting Changes

1. **Keep your branch updated**:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request** on GitHub:
   - Provide a clear title and description
   - Reference any related issues
   - Include screenshots for UI changes
   - Ensure CI/CD checks pass

## Pull Request Guidelines

- Keep PRs focused on a single feature or fix
- Provide clear description of changes
- Link to related issues
- Update documentation if needed
- Ensure all tests pass
- Request review from maintainers

## Reporting Issues

When reporting bugs:
- Use a clear, descriptive title
- Provide steps to reproduce
- Include expected and actual behavior
- Add screenshots if applicable
- Specify your environment (OS, Node version, etc.)

## Feature Requests

When suggesting features:
- Explain the use case
- Describe the expected behavior
- Provide examples if possible
- Consider backward compatibility

## Documentation

- Update README.md for user-facing changes
- Add JSDoc comments for complex functions
- Update API documentation if needed
- Include examples for new features

## Project Structure

```
hr-onboarding-portal/
├── client/          # Frontend code
├── server/          # Backend code
├── shared/          # Shared types and utilities
├── drizzle/         # Database schema
└── docs/            # Documentation
```

## Common Tasks

### Adding a New API Route

1. Define types in `shared/types.ts`
2. Create router in `server/routers.ts`
3. Add tRPC procedure
4. Use in client components

### Adding a New Component

1. Create component in `client/src/components/`
2. Export from component index
3. Add TypeScript types
4. Include JSDoc comments
5. Add tests

### Database Changes

1. Update schema in `drizzle/schema.ts`
2. Generate migration:
   ```bash
   pnpm db:generate
   ```
3. Review migration file
4. Apply migration:
   ```bash
   pnpm db:push
   ```

## Questions?

- Check existing issues and discussions
- Review documentation
- Ask in GitHub discussions
- Contact maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to HR Onboarding Portal! 🎉
