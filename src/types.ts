/**
 * Type definitions for Renderer MCP Server
 */

export interface RendererConfig {
    owner?: string;
    repo?: string;
    branch?: string;
}

export interface TemplateOptions {
    name: string;
    email?: string;
    github?: string;
    linkedin?: string;
    twitter?: string;
    includeProjects?: boolean;
    includeBlog?: boolean;
    includeResume?: boolean;
}

export interface ToolArguments {
    query?: string;
    path?: string;
    config_content?: string;
    config_type?: string;
    feature?: string;
    level?: string;
    [key: string]: unknown;
}
