/**
 * Configuration examples
 */

const CONFIG_EXAMPLES: Record<string, string> = {
    home: `# Home Page Configuration Example

[profile]
name = "John Doe"
tagline = "Full Stack Developer"
bio = "Building the future, one line at a time"
email = "john@example.com"
location = "San Francisco, CA"

[hero]
title = "Hi, I'm John 👋"
subtitle = "I build amazing web experiences"
show_cta = true
cta_text = "View My Work"
cta_link = "/projects.html"

[features]
show_about = true
show_skills = true
show_experience = true
show_social = true

[theme]
mode = "auto"  # auto, light, dark
accent_color = "#0066cc"`,

    projects: `# Projects Configuration Example

[[projects]]
title = "Renderer Framework"
description = "A TOML-driven portfolio system"
tags = ["JavaScript", "TOML", "HTML"]
repo = "https://github.com/username/renderer"
demo = "https://demo.example.com"
docs = "https://docs.example.com"
featured = true
company = "@MyCompany"  # Optional company mention

[[projects]]
title = "Another Cool Project"
description = "Building something awesome"
tags = ["TypeScript", "React", "Node.js"]
repo = "https://github.com/username/project"
featured = false`,

    blog: `# Blog Configuration Example

[blog]
title = "My Blog"
description = "Thoughts on web development"
posts_per_page = 10
show_reading_time = true
show_tags = true
show_author = true

[blog.settings]
enable_comments = false
enable_search = true
enable_rss = true

[blog.features]
code_highlighting = true
math_support = false
table_of_contents = true`,

    resume: `# Resume Configuration Example

[resume]
show_download_button = true
download_url = "/assets/resume.pdf"

[[resume.experience]]
title = "Senior Developer"
company = "@TechCorp"
location = "San Francisco, CA"
start_date = "2022-01"
end_date = "Present"
description = "Leading frontend development"

[[resume.education]]
degree = "B.S. Computer Science"
institution = "Stanford University"
location = "Stanford, CA"
graduation = "2020"

[[resume.skills]]
category = "Languages"
items = ["JavaScript", "TypeScript", "Python"]`,

    social: `# Social Media Configuration Example

[social]
github = "username"
linkedin = "username"
twitter = "username"
email = "contact@example.com"
website = "https://example.com"

[social.settings]
show_icons = true
show_labels = false
open_in_new_tab = true
icon_size = "24px"

[social.links]
# Custom social links
youtube = "channel-id"
dev = "username"
medium = "username"`,

    dashboard: `# Dashboard Configuration Example

[dashboard]
enabled = true
show_analytics = true
show_stats = true

[dashboard.analytics]
show_project_views = true
show_github_stars = true
show_visitor_count = false

[dashboard.features]
enable_charts = true
enable_export = true
refresh_interval = 300  # seconds`,
};

export function getConfigExample(configType: string) {
    const example = CONFIG_EXAMPLES[configType];
    if (!example) {
        return {
            content: [
                {
                    type: "text" as const,
                    text: `Unknown config type: ${configType}. Available types: ${Object.keys(CONFIG_EXAMPLES).join(", ")}`,
                },
            ],
            isError: true,
        };
    }

    return {
        content: [
            {
                type: "text" as const,
                text: `# ${configType.charAt(0).toUpperCase() + configType.slice(1)} Configuration Example\n\n\`\`\`toml\n${example}\n\`\`\`\n\n## Usage\n1. Copy this example to \`config/${configType}.toml\`\n2. Customize the values for your needs\n3. Save and reload your portfolio`,
            },
        ],
    };
}
