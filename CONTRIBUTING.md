# Contributing to Renderer MCP Server

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- TypeScript knowledge
- Familiarity with the [Model Context Protocol](https://modelcontextprotocol.io)

### Setting Up Development Environment

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR_USERNAME/renderer-mcp-server.git
   cd renderer-mcp-server
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Build the Project**
   ```bash
   npm run build
   ```

4. **Start Development Mode**
   ```bash
   npm run watch
   ```

## 📁 Project Structure

```
src/
├── index.ts           # Main server and request routing
├── types.ts           # TypeScript type definitions
├── constants.ts       # Tool definitions and configuration
├── github.ts          # GitHub API interactions
└── tools/             # Tool implementations
    ├── validator.ts   # TOML validation
    ├── template.ts    # Template generation
    ├── examples.ts    # Configuration examples
    ├── features.ts    # Feature search
    └── guides.ts      # Setup guides
```

## 🛠️ Development Workflow

### Adding a New Tool

1. **Define the Tool** in `src/constants.ts`:
   ```typescript
   {
     name: "my_new_tool",
     description: "What it does",
     inputSchema: {
       type: "object",
       properties: {
         param: {
           type: "string",
           description: "Parameter description"
         }
       },
       required: ["param"]
     }
   }
   ```

2. **Implement the Tool** in `src/tools/` or existing file:
   ```typescript
   export function myNewTool(param: string) {
     // Implementation
     return {
       content: [{
         type: "text" as const,
         text: "Result"
       }]
     };
   }
   ```

3. **Add to Router** in `src/index.ts`:
   ```typescript
   case "my_new_tool": {
     const { param } = args as ToolArguments;
     return myNewTool(param!);
   }
   ```

4. **Update Types** in `src/types.ts` if needed

### Code Style

- Use TypeScript strict mode
- Follow existing naming conventions
- Add JSDoc comments for public functions
- Keep functions focused and small
- Use meaningful variable names

Example:
```typescript
/**
 * Validates TOML configuration content
 * @param content - The TOML content to validate
 * @param type - The configuration type
 * @returns Validation result with issues and suggestions
 */
export function validateTomlConfig(content: string, type: string) {
  // Implementation
}
```

## 🧪 Testing

### Manual Testing

Test with MCP Inspector:
```bash
npm run build
npx @modelcontextprotocol/inspector renderer-mcp
```

### Testing Checklist

- [ ] Tool returns expected output
- [ ] Error handling works correctly
- [ ] Input validation is present
- [ ] Documentation is clear
- [ ] Types are correct

## 📝 Documentation

### Update README.md

When adding new features:
- Add to Features section
- Document new tools in Available Tools
- Update examples if needed
- Add configuration options

### Update CHANGELOG.md

Follow [Keep a Changelog](https://keepachangelog.com/) format:
```markdown
## [Unreleased]

### Added
- New tool: `my_new_tool` - Does something awesome
```

## 🔍 Pull Request Process

1. **Create a Branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make Changes**
   - Write clean code
   - Add documentation
   - Test thoroughly

3. **Commit**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

   Use [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation only
   - `refactor:` Code refactoring
   - `test:` Adding tests
   - `chore:` Maintenance

4. **Push**
   ```bash
   git push origin feature/amazing-feature
   ```

5. **Open Pull Request**
   - Clear title and description
   - Reference related issues
   - Explain what and why

### PR Checklist

- [ ] Code follows project style
- [ ] All tests pass
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
- [ ] No console.log statements
- [ ] Types are correct
- [ ] Backward compatible

## 🐛 Reporting Bugs

### Before Reporting

- Check existing issues
- Try latest version
- Gather relevant information

### Bug Report Template

```markdown
**Describe the bug**
Clear description of the bug

**To Reproduce**
Steps to reproduce:
1. Call tool X with Y
2. See error

**Expected behavior**
What should happen

**Environment:**
- OS: [e.g., macOS 14.0]
- Node version: [e.g., 18.0.0]
- Server version: [e.g., 1.0.0]

**Additional context**
Any other relevant information
```

## 💡 Feature Requests

### Template

```markdown
**Feature Description**
Clear description of the feature

**Use Case**
Why is this needed?

**Proposed Solution**
How should it work?

**Alternatives**
Other approaches considered
```

## 🎯 Good First Issues

Look for issues labeled:
- `good first issue`
- `help wanted`
- `documentation`

## 📋 Areas for Contribution

### High Priority
- Additional TOML validators
- More template options
- Improved error messages
- Test coverage

### Documentation
- Usage examples
- Video tutorials
- Blog posts
- Translations

### Tools
- Configuration builder
- Project analyzer
- Performance checker
- Deployment helpers

## 💬 Communication

- **Issues**: For bugs and features
- **Discussions**: For questions and ideas
- **Pull Requests**: For code contributions

## 📜 Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Keep discussions professional

## 🙏 Recognition

Contributors are recognized in:
- README.md contributors section
- CHANGELOG.md
- GitHub contributors page

## ❓ Questions?

- Check existing issues
- Read documentation
- Ask in discussions
- Contact maintainers

---

Thank you for contributing to Renderer MCP Server! 🎉
