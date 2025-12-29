/**
 * Setup guides
 */

const SETUP_GUIDES: Record<string, string> = {
    beginner: `# Renderer Setup Guide - Beginner

## Quick Start in 5 Minutes ⚡

### Step 1: Get the Code
\`\`\`bash
git clone https://github.com/NishikantaRay/renderer.git my-portfolio
cd my-portfolio
\`\`\`

### Step 2: Install Dependencies
\`\`\`bash
npm install
\`\`\`

### Step 3: Start Development Server
\`\`\`bash
npm run dev
\`\`\`

### Step 4: Open in Browser
Visit: http://localhost:3000

## Customize Your Portfolio

### Edit Your Profile
1. Open \`config/home.toml\`
2. Change your name and tagline:
   \`\`\`toml
   [profile]
   name = "Your Name"
   tagline = "Your Role"
   \`\`\`

### Add Projects
1. Open \`config/projects.toml\`
2. Add your projects:
   \`\`\`toml
   [[projects]]
   title = "My Project"
   description = "What I built"
   tags = ["JavaScript", "HTML"]
   repo = "https://github.com/you/project"
   \`\`\`

### Add Social Links
1. Open \`config/social.toml\`
2. Add your profiles:
   \`\`\`toml
   [social]
   github = "your-username"
   linkedin = "your-username"
   \`\`\`

## Deploy Your Site

### GitHub Pages
\`\`\`bash
# Push to GitHub
git add .
git commit -m "My portfolio"
git push origin main

# Enable GitHub Pages in repo settings
\`\`\`

### Vercel (One Click)
1. Push to GitHub
2. Visit vercel.com
3. Import your repository
4. Deploy! 🎉

## Need Help?
- Use \`explore_renderer_docs\` to search documentation
- Use \`get_config_example\` for configuration examples
- Check the GitHub repository for more examples`,

    advanced: `# Renderer Setup Guide - Advanced

## Advanced Configuration & Customization

### Project Structure
\`\`\`
renderer/
├── config/          # TOML configuration files
├── content/         # Markdown content
├── css/            # Stylesheets
├── js/             # JavaScript modules
├── assets/         # Static assets
└── docs/           # Documentation
\`\`\`

### Advanced Configuration

#### Multi-Environment Setup
\`\`\`toml
# config/home.toml
[environment]
mode = "production"  # development, staging, production

[features.production]
analytics = true
debug_mode = false
performance_monitoring = true
\`\`\`

#### Custom Theme Configuration
\`\`\`toml
[theme]
mode = "auto"
primary_color = "#0066cc"
secondary_color = "#00cc66"
font_family = "Inter, system-ui"
border_radius = "8px"
\`\`\`

#### Performance Optimization
\`\`\`toml
[performance]
lazy_loading = true
image_optimization = true
preload_critical = true
cache_strategy = "aggressive"
bundle_splitting = true
\`\`\`

### Custom JavaScript Extensions

#### Add Custom Analytics
\`\`\`javascript
// js/custom-analytics.js
import { trackEvent } from './analytics.js';

// Track custom events
document.addEventListener('DOMContentLoaded', () => {
  trackEvent('portfolio_view', { page: 'home' });
});
\`\`\`

#### Extend TOML Loader
\`\`\`javascript
// js/custom-toml-loader.js
import { loadToml } from './toml-loader.js';

export async function loadCustomConfig(path) {
  const config = await loadToml(path);
  // Add custom processing
  return processConfig(config);
}
\`\`\`

### Advanced Deployment

#### CI/CD with GitHub Actions
\`\`\`yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
\`\`\`

#### Docker Deployment
\`\`\`dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

### Custom Features

#### Add Blog Pagination
\`\`\`toml
[blog]
posts_per_page = 10
show_pagination = true
pagination_style = "numbered"  # numbered, infinite, load-more
\`\`\`

#### Enable Search
\`\`\`toml
[features]
enable_search = true
search_index = ["projects", "blog", "content"]
search_fuzzy = true
\`\`\`

### Performance Monitoring

#### Enable Debug Mode
\`\`\`toml
[debug]
enabled = true
show_performance = true
log_toml_parse = true
log_module_load = true
\`\`\`

#### Analyze Bundle
\`\`\`bash
npm run analyze
\`\`\`

### Security Best Practices
1. Enable Content Security Policy
2. Use HTTPS in production
3. Validate TOML inputs
4. Sanitize markdown content
5. Keep dependencies updated

### Contributing to Renderer
1. Fork the repository
2. Create feature branch
3. Make your changes
4. Add tests
5. Submit pull request

## Resources
- [Full API Documentation](https://github.com/NishikantaRay/renderer/docs)
- [Advanced Examples](https://github.com/NishikantaRay/renderer/examples)
- [Community Showcases](https://github.com/NishikantaRay/renderer/discussions)`,
};

export function getSetupGuide(level: string) {
    return {
        content: [
            {
                type: "text" as const,
                text: SETUP_GUIDES[level] || SETUP_GUIDES.beginner,
            },
        ],
    };
}
