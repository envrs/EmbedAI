# EmbedAI DevContainer

This DevContainer provides a complete development environment for the EmbedAI React Native/Expo project.

## Features

- **Node.js 20** with npm and Bun package manager
- **Expo CLI** for React Native development
- **Java 17** for Android development
- **Ruby & CocoaPods** for iOS development
- **TypeScript** support with ESLint and Prettier
- **VS Code extensions** pre-configured for optimal development
- **Port forwarding** for Expo development server and documentation

## Getting Started

### Prerequisites

1. [Docker Desktop](https://www.docker.com/products/docker-desktop) or Docker Engine
2. [Visual Studio Code](https://code.visualstudio.com/) with the [Dev Containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)

### Opening in DevContainer

1. Clone the repository
2. Open in VS Code
3. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
4. Select "Dev Containers: Reopen in Container"
5. Wait for the container to build and start

### Available Scripts

Once inside the container, you can use these npm scripts:

- `npm run dev` - Start development server with watch mode
- `npm run build` - Build the project
- `npm run test` - Run tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix linting issues
- `npm run type-check` - Run TypeScript type checking
- `npm run docs:generate` - Generate documentation
- `npm run docs:serve` - Serve documentation on port 8080

### Development Workflow

1. **Start Development**: `npm run dev` starts the build watch process
2. **Test Changes**: The container automatically rebuilds on file changes
3. **Run Tests**: `npm test` to run the test suite
4. **Check Types**: `npm run type-check` to verify TypeScript types
5. **View Docs**: `npm run docs:serve` to view documentation at http://localhost:8080

### Port Forwarding

The following ports are automatically forwarded:

- **8080** - Documentation server
- **19006** - Expo Go development server
- **19000** - Metro bundler
- **19001** - Expo DevTools
- **19002** - Expo DevTools (alternate)

### VS Code Extensions

The container includes these pre-installed extensions:

- TypeScript and JavaScript language features
- ESLint and Prettier
- Expo tools
- React Native tools
- GitLab Duo Code Suggestions
- Playwright for testing

### Troubleshooting

**Container fails to build:**
- Ensure Docker Desktop is running
- Check for sufficient disk space
- Try rebuilding: `Dev Containers: Rebuild Container`

**Ports not accessible:**
- Check if ports are already in use on the host
- Verify port forwarding in Docker settings

**Performance issues:**
- Increase Docker Desktop memory allocation
- Use `.dockerignore` to exclude unnecessary files

## Project Structure

```
embedai/
├── src/                 # Source code
├── embedai-native/      # Native modules
├── example/             # Example app
├── docs/                # Documentation
└── .devcontainer/       # DevContainer configuration
```

## Development Tips

1. Use the integrated terminal for all npm commands
2. The container mounts the project volume for live updates
3. Node modules are cached in a separate volume for performance
4. TypeScript and ESLint run automatically on save
5. Use the Expo extension for device testing and debugging
