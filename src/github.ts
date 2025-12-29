/**
 * GitHub API interactions
 */

import { Octokit } from "@octokit/rest";
import { DEFAULT_CONFIG } from "./constants.js";

let octokit: Octokit | null = null;

export function initGitHub(token?: string): void {
    octokit = new Octokit({
        auth: token || process.env.GITHUB_TOKEN,
    });
}

export function getOctokit(): Octokit {
    if (!octokit) {
        throw new Error("GitHub client not initialized. Set GITHUB_TOKEN environment variable.");
    }
    return octokit;
}

export async function exploreRendererDocs(query: string) {
    const client = getOctokit();
    const docsPath = "docs";
    const { owner, repo, branch } = DEFAULT_CONFIG;

    const { data: files } = await client.repos.getContent({
        owner: owner!,
        repo: repo!,
        path: docsPath,
        ref: branch,
    });

    if (!Array.isArray(files)) {
        throw new Error("Expected directory listing");
    }

    const results: string[] = [];
    const queryLower = query.toLowerCase();

    for (const file of files) {
        if (file.type === "file" && file.name.endsWith(".md")) {
            const { data: content } = await client.repos.getContent({
                owner: owner!,
                repo: repo!,
                path: file.path,
                ref: branch,
            });

            if ("content" in content) {
                const decoded = Buffer.from(content.content, "base64").toString("utf-8");

                if (decoded.toLowerCase().includes(queryLower)) {
                    results.push(`## ${file.name}\n\n${decoded.substring(0, 1000)}...\n\n---\n`);
                }
            }
        }
    }

    if (results.length === 0) {
        return {
            content: [
                {
                    type: "text" as const,
                    text: `No documentation found for "${query}". Try searching for: home config, projects config, blog system, TOML configuration, or setup guide.`,
                },
            ],
        };
    }

    return {
        content: [
            {
                type: "text" as const,
                text: `# Documentation Results for "${query}"\n\n${results.join("\n")}`,
            },
        ],
    };
}

export async function getRendererFile(path: string) {
    const client = getOctokit();
    const { owner, repo, branch } = DEFAULT_CONFIG;

    const { data } = await client.repos.getContent({
        owner: owner!,
        repo: repo!,
        path,
        ref: branch,
    });

    if (!("content" in data)) {
        throw new Error("Path is not a file");
    }

    const content = Buffer.from(data.content, "base64").toString("utf-8");

    return {
        content: [
            {
                type: "text" as const,
                text: `# ${path}\n\n\`\`\`\n${content}\n\`\`\``,
            },
        ],
    };
}

export async function listRendererFiles(path: string) {
    const client = getOctokit();
    const { owner, repo, branch } = DEFAULT_CONFIG;

    const { data } = await client.repos.getContent({
        owner: owner!,
        repo: repo!,
        path,
        ref: branch,
    });

    if (!Array.isArray(data)) {
        throw new Error("Path is not a directory");
    }

    const fileList = data.map((item) =>
        `${item.type === "dir" ? "📁" : "📄"} ${item.name}`
    ).join("\n");

    return {
        content: [
            {
                type: "text" as const,
                text: `# Files in ${path || "root"}\n\n${fileList}`,
            },
        ],
    };
}
