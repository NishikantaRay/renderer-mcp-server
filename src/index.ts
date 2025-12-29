#!/usr/bin/env node

/**
 * Renderer MCP Server
 * Helps users explore, configure, and customize their Renderer portfolios
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

// Import constants and types
import { TOOLS } from "./constants.js";
import { ToolArguments, TemplateOptions } from "./types.js";

// Import GitHub functions
import { initGitHub, exploreRendererDocs, getRendererFile, listRendererFiles } from "./github.js";

// Import tool functions
import { validateTomlConfig } from "./tools/validator.js";
import { generateStarterTemplate } from "./tools/template.js";
import { getConfigExample } from "./tools/examples.js";
import { searchRendererFeatures } from "./tools/features.js";
import { getSetupGuide } from "./tools/guides.js";

// Initialize MCP Server
const server = new Server(
    {
        name: "renderer-mcp-server",
        version: "1.0.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

// Tool handlers
server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: TOOLS,
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    try {
        switch (name) {
            case "explore_renderer_docs": {
                const { query } = args as ToolArguments;
                return await exploreRendererDocs(query!);
            }

            case "get_renderer_file": {
                const { path } = args as ToolArguments;
                return await getRendererFile(path!);
            }

            case "list_renderer_files": {
                const { path = "" } = args as ToolArguments;
                return await listRendererFiles(path!);
            }

            case "validate_toml_config": {
                const { config_content, config_type } = args as ToolArguments;
                return validateTomlConfig(config_content!, config_type!);
            }

            case "generate_starter_template": {
                const options = args as unknown as TemplateOptions;
                return generateStarterTemplate(options);
            }

            case "get_config_example": {
                const { config_type } = args as ToolArguments;
                return getConfigExample(config_type!);
            }

            case "search_renderer_features": {
                const { feature } = args as ToolArguments;
                return searchRendererFeatures(feature!);
            }

            case "get_setup_guide": {
                const { level = "beginner" } = args as ToolArguments;
                return getSetupGuide(level!);
            }

            default:
                return {
                    content: [
                        {
                            type: "text",
                            text: `Unknown tool: ${name}`,
                        },
                    ],
                    isError: true,
                };
        }
    } catch (error) {
        return {
            content: [
                {
                    type: "text",
                    text: `Error: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            isError: true,
        };
    }
});

// Start server
async function main() {
    // Initialize GitHub client
    initGitHub();

    const transport = new StdioServerTransport();
    await server.connect(transport);

    console.error("Renderer MCP Server running on stdio");
    console.error("Repository: NishikantaRay/renderer");
    console.error("Ready to help with Renderer framework!");
}

main().catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
});
