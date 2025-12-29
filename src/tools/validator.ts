/**
 * TOML configuration validator
 */

import { parse as parseToml } from "toml";

export function validateTomlConfig(configContent: string, configType: string) {
    try {
        const parsed = parseToml(configContent);

        const issues: string[] = [];
        const suggestions: string[] = [];

        // Validate based on config type
        switch (configType) {
            case "home":
                if (!parsed.profile) issues.push("Missing 'profile' section");
                if (!parsed.hero) issues.push("Missing 'hero' section");
                break;
            case "projects":
                if (!parsed.projects || !Array.isArray(parsed.projects)) {
                    issues.push("Missing or invalid 'projects' array");
                }
                break;
            case "social":
                if (!parsed.social) issues.push("Missing 'social' section");
                break;
            case "resume":
                if (!parsed.resume) issues.push("Missing 'resume' section");
                break;
            case "blog":
                if (!parsed.blog) issues.push("Missing 'blog' section");
                break;
        }

        if (issues.length === 0) {
            return {
                content: [
                    {
                        type: "text" as const,
                        text: `✅ TOML configuration is valid!\n\nParsed structure:\n\`\`\`json\n${JSON.stringify(parsed, null, 2)}\n\`\`\``,
                    },
                ],
            };
        } else {
            return {
                content: [
                    {
                        type: "text" as const,
                        text: `⚠️ Configuration Issues:\n\n${issues.map(i => `- ${i}`).join("\n")}\n\n${suggestions.length > 0 ? `Suggestions:\n${suggestions.map(s => `- ${s}`).join("\n")}` : ""}`,
                    },
                ],
            };
        }
    } catch (error) {
        return {
            content: [
                {
                    type: "text" as const,
                    text: `❌ TOML Syntax Error:\n\n${error instanceof Error ? error.message : String(error)}\n\nPlease check your TOML syntax and try again.`,
                },
            ],
            isError: true,
        };
    }
}
