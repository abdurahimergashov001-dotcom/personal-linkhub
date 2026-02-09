import { ProfileData } from '../lib/types';

export const profileData: ProfileData = {
    name: "Abdurahim Ergashov",
    username: "@abdurahim_design",
    status: "Available for new projects",
    bio: "Product Designer & Frontend Developer crafting intuitive digital experiences with precision and passion.",
    avatarUrl: "https://api.dicebear.com/7.x/notionists/svg?seed=Abdurahim&backgroundColor=e5e7eb",
    links: [
        {
            id: "1",
            title: "Portfolio",
            description: "Selected works and case studies.",
            url: "https://yourportfolio.com",
            iconName: "Briefcase",
            accentColor: "#2563EB", // Royal Blue
            isFeatured: true,
            category: "Work"
        },
        {
            id: "2",
            title: "Latest Projects",
            description: "Explore my recent development experiments.",
            url: "https://github.com/abdurahimergashov001",
            iconName: "Code",
            accentColor: "#10B981", // Emerald Green
            category: "Work"
        },
        {
            id: "3",
            title: "Design Process",
            description: "Insights into my workflow and methodology.",
            url: "https://medium.com",
            iconName: "PenTool",
            accentColor: "#8B5CF6", // Violet
            category: "Thoughts"
        },
        {
            id: "4",
            title: "Contact Me",
            description: "Let's discuss your next big idea.",
            url: "mailto:contact@example.com",
            iconName: "Mail",
            accentColor: "#F59E0B", // Amber
            category: "Connect"
        }
    ],
    socials: [
        { platform: "GitHub", url: "https://github.com", iconName: "Github" },
        { platform: "LinkedIn", url: "https://linkedin.com", iconName: "Linkedin" },
        { platform: "Instagram", url: "https://instagram.com", iconName: "Instagram" },
        { platform: "Twitter", url: "https://twitter.com", iconName: "Twitter" },
    ]
};
