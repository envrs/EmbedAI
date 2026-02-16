# Contributing to embedai

Thank you for your interest in contributing to embedai! This guide will help you get started.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm 8+ or yarn 1.22+
- React Native development environment
- Git

### Setup

1. **Fork the repository**
   ```bash
   git clone https://gitlab.com/your-username/embedai.git
   cd embedai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
embedai/
├── src/                    # Source code
│   ├── chat/              # Chat-specific logic
│   ├── utils/             # Utility functions
│   └── index.ts           # Main exports
├── react-native-embedai/  # Native module
├── example/               # Example app
├── docs/                  # Documentation
└── tests/                 # Test files
```

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

- Test files should be co-located with source files
- Use `.test.ts` or `.spec.ts` suffix
- Follow the existing test patterns
- Aim for 80%+ coverage

## 📝 Code Style

### ESLint & Prettier

We use ESLint and Prettier for code formatting:

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix
```

### TypeScript

- Strict mode enabled
- Use type annotations
- Prefer interfaces over types
- Follow existing patterns

### Git Hooks

Pre-commit hooks run:
- Type checking
- Linting
- Tests

## 🔄 Development Workflow

1. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes**
   - Follow the existing code style
   - Add tests for new features
   - Update documentation

3. **Test your changes**
   ```bash
   npm run test
   npm run type-check
   npm run lint
   ```

4. **Commit changes**
   ```bash
   git commit -m "feat: add your feature description"
   ```

5. **Push and create MR**
   ```bash
   git push origin feature/your-feature-name
   ```

## 📋 Commit Messages

We use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test changes
- `chore:` Maintenance tasks

## 🐛 Bug Reports

When reporting bugs, please include:

- React Native version
- Platform (iOS/Android)
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

## 💡 Feature Requests

- Use the issue tracker
- Provide clear use cases
- Consider API design
- Discuss implementation approach

## 📚 Documentation

- Update README.md for user-facing changes
- Add inline documentation for complex logic
- Update API docs for public APIs
- Consider adding examples

## 🚀 Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create git tag
4. Publish to npm
5. Create GitHub release

## 🤝 Code Review

All contributions require code review. Reviewers check:

- Code quality and style
- Test coverage
- Documentation
- Performance implications
- Breaking changes

## 📞 Getting Help

- Check existing issues
- Read documentation
- Join discussions
- Ask questions in issues

## 📄 License

By contributing, you agree to license your contributions under the MIT License.

---

Thank you for contributing to embedai! 🎉
