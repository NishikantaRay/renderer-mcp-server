# Changelog

All notable changes to the Renderer MCP Server will be documented in this file.

## [1.0.0] - 2025-01-29

### Added
- Initial release of Renderer MCP Server
- 8 powerful tools for Renderer framework assistance:
  - `explore_renderer_docs` - Search and explore documentation
  - `get_renderer_file` - Fetch specific repository files
  - `list_renderer_files` - Browse repository structure
  - `validate_toml_config` - Validate TOML configurations
  - `generate_starter_template` - Generate customized templates
  - `get_config_example` - Get configuration examples
  - `search_renderer_features` - Search for specific features
  - `get_setup_guide` - Get beginner/advanced setup guides
- Modular architecture with separate tool implementations
- Comprehensive documentation and README
- TypeScript type definitions
- GitHub API integration with rate limiting support
- Configuration validation with detailed error messages
- Template generation with customization options

### Features
- Zero-configuration setup with sensible defaults
- Optional GitHub token support for higher API limits
- Clear error messages and validation feedback
- Beginner and advanced setup guides
- Interactive documentation search
- Real-time TOML validation
- Example configurations for all config types

### Developer Experience
- Clean, modular codebase
- TypeScript with strict type checking
- Well-documented code with JSDoc comments
- Easy to extend with new tools
- Comprehensive test coverage ready

## [Unreleased]

### Planned
- Additional configuration validators
- More template options
- Interactive configuration builder
- Plugin system for custom tools
- Cache layer for GitHub API calls
- Offline mode with cached docs
