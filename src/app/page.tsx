"use client";

import { motion } from "framer-motion";
import { profileData } from "@/data/links";
import LinkCard from "@/components/LinkCard";
import ShareButton from "@/components/ShareButton";

export default function Home() {
    const categories = Array.from(new Set(profileData.links.map(l => l.category || "General")));

    return (
        <main className="relative min-h-screen bg-slate-50 text-slate-900">
            {/* Background Subtle Gradient */}
            <div className="fixed inset-0 bg-gradient-animate opacity-60 z-0 pointer-events-none" />

            <ShareButton />

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

                {/* Left Column: Profile (Sticky on Desktop) */}
                <aside className="lg:col-span-4 lg:sticky lg:top-20 lg:h-fit flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="w-40 h-40 lg:w-48 lg:h-48 rounded-2xl border-4 border-white shadow-xl overflow-hidden ring-1 ring-slate-100 rotate-3 hover:rotate-0 transition-transform duration-500">
                            <img
                                src={profileData.avatarUrl}
                                alt={profileData.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {profileData.status && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="absolute -bottom-4 right-0 lg:-right-4 bg-white px-4 py-1.5 rounded-full shadow-md border border-slate-100 flex items-center gap-2 whitespace-nowrap z-20"
                            >
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-sm font-semibold text-slate-600">{profileData.status}</span>
                            </motion.div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-4"
                    >
                        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
                            {profileData.name}
                        </h1>
                        <p className="text-lg text-slate-500 leading-relaxed font-medium">
                            {profileData.bio}
                        </p>
                    </motion.div>

                    {/* Social Icons */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap justify-center lg:justify-start gap-3"
                    >
                        {profileData.socials.map((social) => (
                            <a
                                key={social.platform}
                                href={social.url}
                                className="
                  px-4 py-2 rounded-lg bg-white border border-slate-200 shadow-sm 
                  text-slate-500 font-medium text-sm
                  hover:text-blue-600 hover:border-blue-200 hover:shadow-md hover:-translate-y-0.5
                  transition-all duration-300
                "
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {social.platform}
                            </a>
                        ))}
                    </motion.div>

                    <div className="hidden lg:block pt-8 text-xs text-slate-400 font-medium">
                        <p>&copy; {new Date().getFullYear()} {profileData.name}.<br />All rights reserved.</p>
                    </div>
                </aside>

                {/* Right Column: Content Grid */}
                <section className="lg:col-span-8 space-y-16">
                    {categories.map((category, catIndex) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: catIndex * 0.1, duration: 0.5 }}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <h2 className="text-xl font-bold text-slate-800 flex-shrink-0">
                                    {category}
                                </h2>
                                <div className="h-px bg-slate-200 flex-grow rounded-full" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {profileData.links
                                    .filter(l => (l.category || "General") === category)
                                    .map((link, index) => (
                                        <LinkCard key={link.id} link={link} index={index} />
                                    ))}
                            </div>
                        </motion.div>
                    ))}

                    <div className="lg:hidden text-center text-slate-400 text-sm font-medium pt-8 pb-4">
                        <p>&copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
                    </div>
                </section>

            </div>
        </main>
    );
}
