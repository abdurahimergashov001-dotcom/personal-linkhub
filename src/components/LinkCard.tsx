"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { LinkItem } from "../lib/types";

interface LinkCardProps {
    link: LinkItem;
    index: number;
}

export default function LinkCard({ link, index }: LinkCardProps) {
    const Icon = (LucideIcons as any)[link.iconName] || LucideIcons.ExternalLink;

    const isUrgent = (link.category === "URGENT");

    return (
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
            className="w-full mb-6"
        >
            <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`
          flex flex-col p-6 border-4 transition-all duration-100
          ${isUrgent
                        ? 'bg-brand-red border-white marketing-shadow-white animate-[pulse-red_1.5s_infinite]'
                        : 'bg-black border-white marketing-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none'}
        `}
            >
                <div className="flex items-center gap-4 mb-2">
                    <div className={`p-2 ${isUrgent ? 'bg-white text-black' : 'bg-brand-red text-white'}`}>
                        <Icon size={28} strokeWidth={3} />
                    </div>
                    <h3 className={`text-xl md:text-2xl font-black italic tracking-tighter ${isUrgent ? 'text-white' : 'text-white'}`}>
                        {link.title}
                    </h3>
                </div>

                {link.description && (
                    <p className={`text-sm font-bold ${isUrgent ? 'text-black/80' : 'text-white/60'}`}>
                        {link.description}
                    </p>
                )}

                {isUrgent && (
                    <div className="absolute top-2 right-2 bg-black text-white px-2 py-0.5 text-[10px] font-black animate-blink">
                        HOT REWARD
                    </div>
                )}
            </a>
        </motion.div>
    );
}
