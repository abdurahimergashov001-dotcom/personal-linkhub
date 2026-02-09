"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { LinkItem } from "../lib/types";

interface LinkCardProps {
    link: LinkItem;
    index: number;
}

export default function LinkCard({ link, index }: LinkCardProps) {
    const Icon = (LucideIcons as any)[link.iconName] || LucideIcons.Link;

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, ease: "easeOut", duration: 0.5 }}
            className="w-full mb-4 group"
        >
            <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
          flex items-center p-5 
          glass-card 
          group-hover:border-blue-200 group-hover:bg-white
          active:scale-[0.99]
          relative overflow-hidden
        "
            >
                {/* Soft Background Accent (Hidden by default, shown on hover) */}
                <div
                    className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                />

                <div className="relative z-10 flex items-center justify-between w-full">
                    <div className="flex items-center gap-5">
                        <div
                            className="p-2.5 rounded-lg bg-slate-50 text-slate-500 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors duration-300"
                        >
                            <Icon size={22} strokeWidth={1.5} />
                        </div>

                        <div className="flex flex-col">
                            <span className="font-semibold text-slate-800 tracking-tight group-hover:text-blue-700 transition-colors">
                                {link.title}
                            </span>
                            {link.description && (
                                <span className="text-sm text-slate-500 font-medium mt-0.5 group-hover:text-slate-600 transition-colors">
                                    {link.description}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="text-slate-300 group-hover:text-blue-400 transform group-hover:translate-x-1 transition-all duration-300">
                        <LucideIcons.ChevronRight size={20} />
                    </div>
                </div>
            </a>
        </motion.div>
    );
}
