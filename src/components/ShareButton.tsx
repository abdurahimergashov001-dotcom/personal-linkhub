"use client";

import { motion } from "framer-motion";
import { Copy, Share2 } from "lucide-react";
import { useState } from "react";

export default function ShareButton() {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "Personal Link Hub",
                    text: "Check out my digital portfolio!",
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
        <div className="absolute top-6 right-6 z-50">
            <motion.button
                onClick={handleShare}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="
          p-2 rounded-full 
          bg-white shadow-sm border border-slate-100 
          hover:bg-slate-50 hover:border-slate-200 hover:shadow-md 
          transition-all duration-300
          text-slate-500 hover:text-blue-600
        "
                aria-label="Share"
            >
                {copied ? <Copy size={20} className="text-emerald-500" /> : <Share2 size={20} />}
            </motion.button>

            {copied && (
                <span className="absolute top-12 right-0 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded shadow-sm whitespace-nowrap">
                    Copied!
                </span>
            )}
        </div>
    );
}
