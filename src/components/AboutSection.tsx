"use client";

import { motion } from "framer-motion";

export const AboutSection = () => {
    return (
        <section className="relative z-10 -mt-[100vh]">
            <div className="container mx-auto px-4">
                {/* Section 1: The Ritual */}
                <div className="flex min-h-screen flex-col justify-center py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-10%" }}
                        className="max-w-2xl"
                    >
                        <h2 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl">
                            The Art of <br />
                            <span className="text-stone-400">Deconstruction.</span>
                        </h2>
                        <p className="text-lg leading-relaxed text-stone-400 md:text-xl">
                            Witness the alchemy of elite ingredients. Every swirl of milk and
                            cascade of ice is a choreographed movement in our pursuit of
                            the perfect pour.
                        </p>
                    </motion.div>
                </div>

                {/* Section 2: Craft & Origin */}
                <div className="flex min-h-screen items-center justify-end py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-10%" }}
                        className="max-w-2xl text-right"
                    >
                        <h3 className="mb-6 text-4xl font-semibold text-white md:text-6xl">
                            Engineered for <br />
                            <span className="text-stone-400">Impact.</span>
                        </h3>
                        <p className="text-lg leading-relaxed text-stone-400 md:text-xl">
                            Inspired by the bold DTC energy of Wandering Bear and the
                            artisanal purity of Califia Farms. Our "Cold Brew on Tap" logic
                            ensures peak freshness from the first drop to the last.
                        </p>
                    </motion.div>
                </div>

                {/* Section 3: The Profile */}
                <div className="flex min-h-screen flex-col justify-center py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-10%" }}
                        className="grid grid-cols-1 gap-12 md:grid-cols-3"
                    >
                        <div className="space-y-4">
                            <h4 className="text-xl font-bold text-white uppercase tracking-widest">Texture</h4>
                            <p className="text-stone-500">Silky, velvet-like microfoam influenced by La Colombe's draft technology.</p>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-xl font-bold text-white uppercase tracking-widest">Body</h4>
                            <p className="text-stone-500">Full-bodied, dark cocoa notes with a bright, clean citrus finish.</p>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-xl font-bold text-white uppercase tracking-widest">Origin</h4>
                            <p className="text-stone-500">Single-origin beans ethically sourced from the high altitudes of Ethiopia.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
