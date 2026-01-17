"use client";

import { motion } from "framer-motion";

export const FooterCTA = () => {
    return (
        <section className="bg-[#050505] py-32">
            <div className="container mx-auto px-4">
                <div className="rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.05] to-transparent p-12 text-center md:p-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-8 text-4xl font-bold tracking-tighter text-white md:text-7xl">
                            Elevate Your <br />
                            Daily Grind.
                        </h2>
                        <div className="flex flex-col items-center justify-center gap-6 md:flex-row">
                            <button className="h-14 rounded-full bg-white px-10 text-lg font-bold text-black transition-transform hover:scale-105 active:scale-95">
                                Start Your Subscription
                            </button>
                            <button className="h-14 rounded-full border border-white/20 bg-transparent px-10 text-lg font-bold text-white transition-colors hover:bg-white/5 active:scale-95">
                                Explore the Craft
                            </button>
                        </div>
                        <p className="mt-8 text-sm text-stone-600 tracking-widest uppercase">
                            Limited slots available for January.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
