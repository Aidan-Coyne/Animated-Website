"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Elena Rodriguez",
        role: "Culinary Critic",
        content: "The texture is unlike anything else. It's not just coffee; it's a sensory experience that redefines the luxury morning ritual.",
        rating: 5,
    },
    {
        name: "Marcus Thorne",
        role: "Creative Director",
        content: "Minimalist, bold, and unapologetically premium. This brand understands that the craft is just as important as the taste.",
        rating: 5,
    },
    {
        name: "Sarah Jenkins",
        role: "Wellness Advocate",
        content: "The cleanest label I've ever seen. No gums, no fillers—just pure, high-impact energy that fuels my day.",
        rating: 5,
    },
];

export const Testimonials = () => {
    return (
        <section className="bg-[#050505] py-32">
            <div className="container mx-auto px-4">
                <div className="mb-20 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
                        Reserved for the <br />
                        <span className="text-stone-500">Discerning.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2, duration: 0.8 }}
                            viewport={{ once: true }}
                            className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-colors hover:border-white/10"
                        >
                            <div className="mb-6 flex gap-1">
                                {[...Array(t.rating)].map((_, idx) => (
                                    <Star key={idx} className="h-4 w-4 fill-stone-400 text-stone-400" />
                                ))}
                            </div>
                            <p className="mb-8 text-lg italic text-stone-400">"{t.content}"</p>
                            <div>
                                <h4 className="font-bold text-white">{t.name}</h4>
                                <p className="text-sm text-stone-600">{t.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
