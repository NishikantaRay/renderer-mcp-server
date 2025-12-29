/**
 * Starter template generator
 */

import { TemplateOptions } from "../types.js";

export function generateStarterTemplate(options: TemplateOptions) {
    const {
        name,
        email,
        github,
        linkedin,
        twitter,
        includeProjects = true,
        includeBlog = false,
        includeResume = true,
    } = options;

    const homeConfig = `# Home Page Configuration
[profile]
name = "${name}"
tagline = "Developer & Creator"
${email ? `email = "${email}"` : "# email = \"your.email@example.com\""}

[hero]
title = "Hi, I'm ${name.split(" ")[0]} 👋"
subtitle = "Building amazing things on the web"
show_cta = true
cta_text = "View My Work"
cta_link = "${includeProjects ? "/projects.html" : "#"}"

[features]
show_about = true
show_skills = true
show_social = true`;

    const socialConfig = `# Social Media Configuration
[social]
${github ? `github = "${github}"` : "# github = \"your-username\""}
${linkedin ? `linkedin = "${linkedin}"` : "# linkedin = \"your-username\""}
${twitter ? `twitter = "${twitter}"` : "# twitter = \"your-username\""}
${email ? `email = "${email}"` : "# email = \"your.email@example.com\""}

[social.settings]
show_icons = true
show_labels = false
open_in_new_tab = true`;

    const projectsConfig = includeProjects
        ? `# Projects Configuration
[[projects]]
title = "My First Project"
description = "A cool project I built"
tags = ["JavaScript", "HTML", "CSS"]
repo = "https://github.com/${github || "username"}/project-name"
demo = "https://demo.example.com"
featured = true

[[projects]]
title = "Another Project"
description = "Another amazing project"
tags = ["TypeScript", "React"]
repo = "https://github.com/${github || "username"}/another-project"`
        : null;

    const structure = `
# Generated Renderer Portfolio Structure

## 📁 Project Structure
\`\`\`
my-portfolio/
├── index.html
├── config/
│   ├── home.toml
│   ├── social.toml
${includeProjects ? "│   ├── projects.toml\n" : ""}${includeBlog ? "│   ├── blog.toml\n" : ""}${includeResume ? "│   └── resume.toml\n" : ""}├── content/
│   └── about.md
├── css/
│   └── (copy from Renderer repo)
└── js/
    └── (copy from Renderer repo)
\`\`\`

## 📝 Configuration Files

### config/home.toml
\`\`\`toml
${homeConfig}
\`\`\`

### config/social.toml
\`\`\`toml
${socialConfig}
\`\`\`

${projectsConfig ? `### config/projects.toml\n\`\`\`toml\n${projectsConfig}\n\`\`\`\n` : ""}

## 🚀 Next Steps

1. **Clone Renderer Repository:**
   \`\`\`bash
   git clone https://github.com/NishikantaRay/renderer.git my-portfolio
   cd my-portfolio
   \`\`\`

2. **Replace Configuration Files:**
   Copy the generated config files above into the \`config/\` directory

3. **Customize Content:**
   Edit markdown files in \`content/\` directory

4. **Run Development Server:**
   \`\`\`bash
   npm install
   npm run dev
   \`\`\`

5. **Visit:** http://localhost:3000

## 📚 Learn More
- [Full Documentation](https://github.com/NishikantaRay/renderer/tree/main/docs)
- [Configuration Guide](https://github.com/NishikantaRay/renderer/blob/main/docs/HOME_CONFIG.md)
- [Examples](https://renderer.nishikanta.in)
`;

    return {
        content: [
            {
                type: "text" as const,
                text: structure,
            },
        ],
    };
}
