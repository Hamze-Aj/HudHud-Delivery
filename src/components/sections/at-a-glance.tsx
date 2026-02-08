"use client";

import { Package, Users, Briefcase, Star } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
    {
        icon: Package,
        value: "50K+",
        label: "Orders Completed",
        description: "Successfully delivered",
        color: "#EE4D2D",
    },
    {
        icon: Users,
        value: "5K+",
        label: "Active Drivers",
        description: "Ready to serve you",
        color: "#7C3AED",
    },
    {
        icon: Briefcase,
        value: "1K+",
        label: "Service Providers",
        description: "Verified professionals",
        color: "#EE4D2D",
    },
    {
        icon: Star,
        value: "4.8/5",
        label: "Average Rating",
        description: "Customer satisfaction",
        color: "#7C3AED",
    },
];

export function AtAGlance() {
    return (
        <section className="w-full bg-[#FAFAFA] py-20 lg:py-24">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-3 inline-block rounded-full bg-[#E9E3F8] px-4 py-1.5 text-sm font-medium text-[#7C3AED]"
                    >
                        Our Impact
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mb-4 text-3xl font-bold text-[#7C3AED] sm:text-4xl md:text-5xl"
                    >
                        At a Glance
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-base text-gray-500 sm:text-lg"
                    >
                        Real-time metrics that showcase our growth and commitment
                    </motion.p>
                </div>

                {/* Stats Grid */}
                <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative flex flex-col items-center rounded-[24px] bg-white p-8 shadow-sm transition-all hover:shadow-md"
                        >
                            {/* Icon */}
                            <div
                                className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl"
                                style={{ backgroundColor: `${stat.color}15` }}
                            >
                                <stat.icon className="h-7 w-7" style={{ color: stat.color }} />
                            </div>

                            {/* Value */}
                            <div
                                className="mb-2 text-4xl font-bold"
                                style={{ color: stat.color }}
                            >
                                {stat.value}
                            </div>

                            {/* Label */}
                            <div className="mb-1 text-center text-base font-semibold text-gray-900">
                                {stat.label}
                            </div>

                            {/* Description */}
                            <div className="text-center text-sm text-gray-500">
                                {stat.description}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#EE4D2D] via-[#B8366D] to-[#7C3AED] p-12 text-center shadow-lg"
                >
                    <div className="relative z-10">
                        <h3 className="mb-2 text-2xl font-bold text-white sm:text-3xl">
                            Join thousands of satisfied customers and partners on HudHud
                        </h3>
                        <p className="text-base text-white/90 sm:text-lg">
                            Growing stronger every day, together
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
