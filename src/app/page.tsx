"use client";

import { profileData } from "@/data/links";
import LinkCard from "@/components/LinkCard";
import ShareButton from "@/components/ShareButton";
import { motion } from "framer-motion";

export default function Home() {
    const categories = Array.from(new Set(profileData.links.map(l => l.category || "General")));

    return (
        <main className="relative min-h-screen w-full flex flex-col items-center bg-black overflow-x-hidden pt-20 pb-10 px-4">
            {/* Top Scarcity Bar */}
            <div className="fixed top-0 left-0 w-full bg-brand-red text-white py-2 z-50 overflow-hidden">
                <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
                    {Array(10).fill(0).map((_, i) => (
                        <span key={i} className="text-sm font-black mx-4 italic">
                            🚨 {profileData.status} 🚨 GET THE OFFER NOW 🚨 TIME IS RUNNING OUT 🚨
                        </span>
                    ))}
                </div>
            </div>
            <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

            {/* Share Button (Repositioned for impact) */}
            <div className="fixed bottom-8 right-8 z-50">
                <ShareButton />
            </div>

            {/* Hero Section */}
            <section className="flex flex-col items-center mb-16 text-center max-w-2xl w-full">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="relative mb-8"
                >
                    <div className="absolute inset-0 bg-brand-red blur-3xl opacity-50 pulse-red" />
                    <div className="relative w-40 h-40 border-8 border-white bg-white rotate-6 hover:rotate-0 transition-transform duration-300 overflow-hidden shadow-[15px_15px_0px_#FF0000]">
                        <img
                            src={profileData.avatarUrl}
                            alt={profileData.name}
                            className="w-full h-full object-cover grayscale contrast-125"
                        />
                    </div>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl font-black italic tracking-tighter mb-2 glitch-text leading-none"
                >
                    {profileData.name}
                </motion.h1>

                <motion.div
                    className="bg-white text-black px-4 py-1 font-black text-xl mb-6 shadow-[8px_8px_0px_#FF0000] -rotate-2"
                >
                    {profileData.username}
                </motion.div>

                <p className="text-white text-2xl font-black italic leading-tight max-w-lg mb-10 border-l-8 border-brand-red pl-4">
                    &quot;{profileData.bio}&quot;
                </p>

                {/* Real-time stats section for social proof */}
                <div className="grid grid-cols-3 gap-4 w-full mb-10">
                    <div className="bg-brand-red/20 border border-brand-red p-4">
                        <div className="text-3xl font-black text-white underline">100+</div>
                        <div className="text-[10px] text-white/60">PROJECTS</div>
                    </div>
                    <div className="bg-brand-red/20 border border-brand-red p-4">
                        <div className="text-3xl font-black text-white underline">$50M+</div>
                        <div className="text-[10px] text-white/60">REVENUE</div>
                    </div>
                    <div className="bg-brand-red/20 border border-brand-red p-4">
                        <div className="text-3xl font-black text-white underline">5.0</div>
                        <div className="text-[10px] text-white/60">RATING</div>
                    </div>
                </div>
            </section>

            {/* Aggressive CTA Section */}
            <section className="w-full max-w-md space-y-12">
                {categories.map((category) => (
                    <div key={category} className="relative">
                        <div className="absolute -top-3 left-4 bg-brand-red text-white px-3 py-0.5 text-xs font-black z-10 skew-x-12">
                            {category}
                        </div>
                        <div className="space-y-4 pt-4 border-2 border-white/20 p-4">
                            {profileData.links
                                .filter(l => (l.category || "General") === category)
                                .map((link, index) => (
                                    <LinkCard key={link.id} link={link} index={index} />
                                ))}
                        </div>
                    </div>
                ))}
            </section>

            {/* Footer Strip */}
            <footer className="mt-20 w-screen bg-white text-black py-4 -rotate-1 scale-110">
                <div className="flex justify-around items-center px-4 font-black italic tracking-widest overflow-hidden">
                    {profileData.socials.map((social) => (
                        <a key={social.platform} href={social.url} className="hover:underline">{social.platform}</a>
                    ))}
                </div>
            </footer>

            {/* Bottom Danger Stripes */}
            <div className="fixed bottom-0 left-0 w-full h-4 bg-danger-stripes z-50" />
        </main>
    );
}
