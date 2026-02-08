"use client";

import { Building2, TrendingUp, Clock, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const partners = [
    { name: "FastDelivery", color: "#EE4D2D" },
    { name: "iServices", color: "#84CC16" },
    { name: "MegaStore", color: "#6366F1" },
    { name: "SuperMart", color: "#06B6D4" },
    { name: "TechCorp", color: "#3B82F6" },
    { name: "GlobalMart", color: "#10B981" },
    { name: "eShop", color: "#EF4444" },
    { name: "FreshFood", color: "#8B5CF6" },
];

const stats = [
    {
        icon: TrendingUp,
        value: "100+",
        label: "Partner Businesses",
        bgColor: "#FEE2E2",
        iconColor: "#EF4444",
    },
    {
        icon: Clock,
        value: "99.9%",
        label: "Uptime",
        bgColor: "#E0E7FF",
        iconColor: "#6366F1",
    },
    {
        icon: Headphones,
        value: "24/7",
        label: "Support",
        bgColor: "#FEE2E2",
        iconColor: "#EF4444",
    },
];

export function TrustedPartners() {
    // Duplicate partners array for seamless loop
    const duplicatedPartners = [...partners, ...partners];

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
                        Our Partners
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mb-4 text-3xl font-bold text-[#7C3AED] sm:text-4xl md:text-5xl"
                    >
                        Trusted by Many
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-base text-gray-500 sm:text-lg"
                    >
                        Partnering with leading brands and businesses
                    </motion.p>
                </div>

                {/* Scrolling Partners */}
                <div className="relative mb-16 overflow-hidden">
                    {/* Gradient overlays */}
                    <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[#FAFAFA] to-transparent"></div>
                    <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[#FAFAFA] to-transparent"></div>

                    <motion.div
                        className="flex gap-6"
                        animate={{
                            x: [0, -1 * (partners.length * 180)],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 30,
                                ease: "linear",
                            },
                        }}
                    >
                        {duplicatedPartners.map((partner, index) => (
                            <div
                                key={`${partner.name}-${index}`}
                                className="group relative flex min-w-[164px] flex-col items-center justify-center rounded-[20px] bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30"
                            >
                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-purple-500/0 to-purple-500/0 opacity-0 transition-opacity duration-300 group-hover:from-purple-500/20 group-hover:to-pink-500/20 group-hover:opacity-100"></div>

                                {/* Icon */}
                                <div
                                    className="relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                                    style={{ backgroundColor: `${partner.color}15` }}
                                >
                                    <Building2
                                        className="h-7 w-7"
                                        style={{ color: partner.color }}
                                    />
                                </div>

                                {/* Name */}
                                <div
                                    className="relative z-10 mb-1 text-center text-base font-bold transition-colors duration-300"
                                    style={{ color: partner.color }}
                                >
                                    {partner.name}
                                </div>

                                {/* Partner label */}
                                <div className="relative z-10 text-center text-xs uppercase tracking-wider text-gray-400">
                                    PARTNER
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap items-center justify-center gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-4 rounded-[20px] bg-white px-8 py-6 shadow-sm"
                        >
                            {/* Icon */}
                            <div
                                className="flex h-12 w-12 items-center justify-center rounded-xl"
                                style={{ backgroundColor: stat.bgColor }}
                            >
                                <stat.icon className="h-6 w-6" style={{ color: stat.iconColor }} />
                            </div>

                            {/* Content */}
                            <div>
                                <div
                                    className="text-2xl font-bold"
                                    style={{ color: stat.iconColor }}
                                >
                                    {stat.value}
                                </div>
                                <div className="text-sm text-gray-500">{stat.label}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
