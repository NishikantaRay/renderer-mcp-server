/**
 * Feature search and documentation
 */

const FEATURE_MAP: Record<string, string> = {
    "dark mode": `# Dark Mode Feature

Renderer includes automatic dark mode support:

## Configuration (config/home.toml)
\`\`\`toml
[theme]
mode = "auto"  # Options: auto, light, dark
\`\`\`

## How it works:
- **auto**: Follows system preferences
- **light**: Always light theme
- **dark**: Always dark theme

Users can toggle themes with the theme switcher button.`,

    analytics: `# Analytics & Dashboard

Renderer includes optional analytics features:

## Enable Analytics (config/dashboard.toml)
\`\`\`toml
[dashboard]
enabled = true
show_analytics = true

[dashboard.analytics]
show_project_views = true
show_github_stars = true
\`\`\`

## Features:
- Project view tracking
- GitHub statistics
- Visitor metrics
- Performance monitoring`,

    "@mentions": `# @Mention System

Professional company mentions with enhanced styling:

## Usage in Projects (config/projects.toml)
\`\`\`toml
[[projects]]
title = "Corporate Project"
company = "@TechCorp"
description = "Built at @TechCorp"
\`\`\`

## Features:
- Automatic styling for @mentions
- Hover effects
- Company attribution
- Professional formatting`,

    "toml config": `# TOML Configuration

Renderer uses TOML for configuration:

## Benefits:
- Human-readable format
- Easy to edit
- Type-safe parsing
- No build step required

## Configuration Files:
- \`config/home.toml\` - Homepage settings
- \`config/projects.toml\` - Projects data
- \`config/blog.toml\` - Blog settings
- \`config/resume.toml\` - Resume data
- \`config/social.toml\` - Social links

## Example:
\`\`\`toml
[profile]
name = "Your Name"
tagline = "Your Role"
\`\`\``,

    performance: `# Performance Features

Renderer is optimized for speed:

## Features:
- **Lazy Loading**: Images and content load on-demand
- **Code Splitting**: Minimal initial JavaScript
- **Zero Build**: No compilation needed
- **Caching**: Smart browser caching
- **Performance Monitor**: Built-in monitoring

## Configuration:
\`\`\`toml
[performance]
lazy_loading = true
cache_enabled = true
preload_critical = true
\`\`\``,
};

export function searchRendererFeatures(feature: string) {
    const featureLower = feature.toLowerCase();
    const result = FEATURE_MAP[featureLower] || Object.entries(FEATURE_MAP)
        .find(([key]) => key.includes(featureLower) || featureLower.includes(key))?.[1];

    if (!result) {
        return {
            content: [
                {
                    type: "text" as const,
                    text: `Feature "${feature}" not found. Available features:\n\n${Object.keys(FEATURE_MAP).map(k => `- ${k}`).join("\n")}\n\nTry using explore_renderer_docs for more detailed searches.`,
                },
            ],
        };
    }

    return {
        content: [
            {
                type: "text" as const,
                text: result,
            },
        ],
    };
}
