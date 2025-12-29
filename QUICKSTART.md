# Quick Start Guide - Renderer MCP Server

Get started with Renderer MCP Server in under 5 minutes!

## 📦 Installation

```bash
npm install -g renderer-mcp-server
```

## ⚙️ Setup with Claude Desktop

### 1. Locate Config File

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

### 2. Add Server Configuration

Open the config file and add:

```json
{
  "mcpServers": {
    "renderer": {
      "command": "renderer-mcp",
      "env": {
        "GITHUB_TOKEN": "your_github_token_optional"
      }
    }
  }
}
```

### 3. Get GitHub Token (Optional)

For higher API rate limits:

1. Visit: https://github.com/settings/tokens/new
2. Set name: "Renderer MCP Server"
3. Select scope: `public_repo`
4. Generate and copy token
5. Add to config above

### 4. Restart Claude Desktop

Close and reopen Claude Desktop. The server should now be available!

## 🎯 Try It Out

Ask Claude questions like:

### Explore Documentation
```
"Show me how to configure the home page in Renderer"
"How do I add dark mode to my portfolio?"
```

### Generate Template
```
"Create a portfolio template for John Doe with GitHub and projects"
```

### Validate Configuration
```
"Validate this TOML config:
[profile]
name = 'Jane Doe'
tagline = 'Developer'
"
```

### Get Examples
```
"Show me an example projects.toml configuration"
"What's an example of a resume config?"
```

### Search Features
```
"How does the @mention system work?"
"Tell me about analytics features"
```

### Setup Guide
```
"Give me a beginner setup guide"
"Show advanced deployment options"
```

## 🛠️ Available Commands

When using Claude, you can:

| Command | What it does |
|---------|-------------|
| `explore_renderer_docs` | Search documentation |
| `get_renderer_file` | View specific files |
| `list_renderer_files` | Browse repository |
| `validate_toml_config` | Validate configurations |
| `generate_starter_template` | Create custom templates |
| `get_config_example` | Get example configs |
| `search_renderer_features` | Find features |
| `get_setup_guide` | Get setup instructions |

## 🚀 Common Tasks

### Start a New Portfolio

1. Ask: "Generate a starter template for [Your Name]"
2. Follow the instructions provided
3. Clone and customize

### Fix Configuration Errors

1. Copy your TOML config
2. Ask: "Validate this config: [paste config]"
3. Review and fix issues

### Learn Features

1. Ask: "Show me available features"
2. Search specific features
3. Get implementation examples

## 🔧 Troubleshooting

### Server Not Showing

1. Check config file syntax (valid JSON)
2. Verify `renderer-mcp` command exists: `which renderer-mcp`
3. Restart Claude Desktop
4. Check Claude logs

### API Rate Limiting

Without GitHub token: 60 requests/hour
With token: 5000 requests/hour

Add token to config to avoid limits.

### Command Not Found

```bash
# Reinstall globally
npm install -g renderer-mcp-server

# Verify installation
renderer-mcp --version
```

## 📚 Next Steps

- [Full README](README.md) - Complete documentation
- [Contributing](CONTRIBUTING.md) - Help improve the server
- [Changelog](CHANGELOG.md) - Version history
- [Renderer Docs](https://github.com/NishikantaRay/renderer) - Framework documentation

## 💬 Get Help

- **Issues**: [Report bugs](https://github.com/NishikantaRay/renderer-mcp-server/issues)
- **Discussions**: [Ask questions](https://github.com/NishikantaRay/renderer-mcp-server/discussions)
- **Documentation**: [Read docs](https://github.com/NishikantaRay/renderer/tree/main/docs)

---

Happy building! 🎉
