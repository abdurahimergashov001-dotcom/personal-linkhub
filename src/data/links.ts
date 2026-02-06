import { ProfileData } from '../lib/types';

export const profileData: ProfileData = {
    name: "Ergashov Abdurahim", // Yangilangan ism
    username: "KING OF DESIGN",
    status: "🚀 2 SLOTS LEFT THIS MONTH",
    bio: "I help visionary founders build category-defining products. 100+ projects delivered. $50M+ revenue generated for clients.",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marketing&mood[]=happy",
    links: [
        {
            id: "1",
            title: "YES! I WANT TO SCALE MY BUSINESS",
            description: "Book a 15-min strategy audit. Limited availability.",
            url: "https://calendly.com/strategy",
            iconName: "Zap",
            accentColor: "#FF0000",
            isFeatured: true,
            category: "URGENT"
        },
        {
            id: "2",
            title: "FREE MASTERCLASS: 0 TO $10K/MO",
            description: "Join 5,000+ students on the journey to freedom.",
            url: "https://webinar.com",
            iconName: "PlayCircle",
            accentColor: "#FFFFFF",
            category: "FREE VALUE"
        },
        {
            id: "3",
            title: "MY PROJECT PORTFOLIO (TOP 1%)",
            description: "See the work that generated millions in revenue.",
            url: "https://behance.net",
            iconName: "Target",
            accentColor: "#FF0000",
            category: "PROOF"
        },
        {
            id: "4",
            title: "JOIN THE INNER CIRCLE (TELEGRAM)",
            description: "Daily alpha on design, tech, and marketing.",
            url: "https://t.me/channel",
            iconName: "Send",
            accentColor: "#FFFFFF",
            category: "COMMUNITY"
        }
    ],
    socials: [
        { platform: "TWITTER", url: "https://twitter.com", iconName: "Twitter" },
        { platform: "INSTAGRAM", url: "https://instagram.com", iconName: "Instagram" },
        { platform: "LINKEDIN", url: "https://linkedin.com", iconName: "Linkedin" },
    ]
};
