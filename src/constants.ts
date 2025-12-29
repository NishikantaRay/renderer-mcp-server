/**
 * Constants and configuration for Renderer MCP Server
 */

import { RendererConfig } from "./types.js";
import { Tool } from "@modelcontextprotocol/sdk/types.js";

export const DEFAULT_CONFIG: RendererConfig = {
    owner: "NishikantaRay",
    repo: "renderer",
    branch: "main"
};

export const TOOLS: Tool[] = [
    {
        name: "explore_renderer_docs",
        description: "Search and explore Renderer framework documentation. Returns relevant documentation sections based on your query.",
        inputSchema: {
            type: "object",
            properties: {
                query: {
                    type: "string",
                    description: "What you want to learn about (e.g., 'TOML configuration', 'project setup', 'blog system')",
                },
            },
            required: ["query"],
        },
    },
    {
        name: "get_renderer_file",
        description: "Get the contents of a specific file from the Renderer repository. Useful for viewing examples, configs, or source code.",
        inputSchema: {
            type: "object",
            properties: {
                path: {
                    type: "string",
                    description: "File path in the repository (e.g., 'config/home.toml', 'docs/HOME_CONFIG.md')",
                },
            },
            required: ["path"],
        },
    },
    {
        name: "list_renderer_files",
        description: "List files and directories in a specific path of the Renderer repository.",
        inputSchema: {
            type: "object",
            properties: {
                path: {
                    type: "string",
                    description: "Directory path (e.g., 'config', 'docs', 'js'). Leave empty for root.",
                    default: "",
                },
            },
        },
    },
    {
        name: "validate_toml_config",
        description: "Validate TOML configuration syntax and structure. Checks for common errors and provides suggestions.",
        inputSchema: {
            type: "object",
            properties: {
                config_content: {
                    type: "string",
                    description: "The TOML configuration content to validate",
                },
                config_type: {
                    type: "string",
                    enum: ["home", "projects", "blog", "resume", "social"],
                    description: "Type of configuration file",
                },
            },
            required: ["config_content", "config_type"],
        },
    },
    {
        name: "generate_starter_template",
        description: "Generate a complete starter template for a Renderer portfolio with customized configuration.",
        inputSchema: {
            type: "object",
            properties: {
                name: {
                    type: "string",
                    description: "Your full name",
                },
                email: {
                    type: "string",
                    description: "Your email address",
                },
                github: {
                    type: "string",
                    description: "Your GitHub username",
                },
                linkedin: {
                    type: "string",
                    description: "Your LinkedIn username",
                },
                twitter: {
                    type: "string",
                    description: "Your Twitter/X username",
                },
                include_projects: {
                    type: "boolean",
                    description: "Include projects page",
                    default: true,
                },
                include_blog: {
                    type: "boolean",
                    description: "Include blog page",
                    default: false,
                },
                include_resume: {
                    type: "boolean",
                    description: "Include resume page",
                    default: true,
                },
            },
            required: ["name"],
        },
    },
    {
        name: "get_config_example",
        description: "Get example TOML configuration with explanations for a specific section.",
        inputSchema: {
            type: "object",
            properties: {
                config_type: {
                    type: "string",
                    enum: ["home", "projects", "blog", "resume", "social", "dashboard"],
                    description: "Type of configuration example needed",
                },
            },
            required: ["config_type"],
        },
    },
    {
        name: "search_renderer_features",
        description: "Search for specific features or capabilities in the Renderer framework.",
        inputSchema: {
            type: "object",
            properties: {
                feature: {
                    type: "string",
                    description: "Feature to search for (e.g., 'dark mode', 'analytics', '@mentions')",
                },
            },
            required: ["feature"],
        },
    },
    {
        name: "get_setup_guide",
        description: "Get step-by-step setup instructions for using the Renderer framework.",
        inputSchema: {
            type: "object",
            properties: {
                level: {
                    type: "string",
                    enum: ["beginner", "advanced"],
                    description: "Experience level",
                    default: "beginner",
                },
            },
        },
    },
];
