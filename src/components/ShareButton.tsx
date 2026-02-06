"use client";

import { Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ShareButton() {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "Personal Link Hub",
                    text: "Check out my digital resources!",
                    url: window.location.href,
                });
            } catch (error) {
                console.error("Error sharing:", error);
            }
        } else {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="fixed top-8 right-8 z-50">
            <motion.button
                onClick={handleShare}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="relative p-3.5 glass rounded-2xl flex items-center gap-2 group"
            >
                <Share2 size={20} className="text-white/70 group-hover:text-white transition-colors" />
                <span className="text-white/50 group-hover:text-white text-sm font-medium transition-colors hidden sm:inline">Share</span>
            </motion.button>

            <AnimatePresence>
                {copied && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full mt-3 right-0 px-4 py-2 glass rounded-lg text-xs font-medium text-accent-cyan whitespace-nowrap"
                    >
                        Copied to clipboard!
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
