export interface Tool {
    title: string;
    description: string;
    href: string;
    isExternal?: boolean;
    icon: string;
}

export const toolsConfig: Tool[] = [
    {
        title: "Article Manager",
        description: "Our core block-based editorial engine. Build rich articles with components instead of raw HTML.",
        href: "/admin",
        icon: "📝"
    },
    {
        title: "Analytics Dashboard",
        description: "Deep insights into reading time, engagement, and block-level interactions. (Coming Soon)",
        href: "#",
        icon: "📊"
    },
    {
        title: "Newsletter Tool",
        description: "Automated distribution for engineering and news updates. Integrated with Mailgun.",
        href: "#",
        icon: "✉️"
    },
    {
        title: "Media Library",
        description: "Centralized asset management for featured images and inline article media.",
        href: "#",
        icon: "🖼️"
    },
    {
        title: "Antigravity UI",
        description: "The component system powering this platform. Glassmorphism and modern bento-grids.",
        href: "/about",
        icon: "✨"
    }
];
