"use client";

import { Bike, Headphones, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const opportunities = [
    {
        icon: Bike,
        title: "Delivery Riders",
        description: "Be your own boss with flexible hours and competitive earnings",
        color: "#EE4D2D",
    },
    {
        icon: Headphones,
        title: "Customer Support",
        description: "Help customers and partners have the best experience",
        color: "#EE4D2D",
    },
    {
        icon: TrendingUp,
        title: "Operations Team",
        description: "Keep HudHud running smoothly across the city",
        color: "#EE4D2D",
    },
];

export function Careers() {
    return (
        <section id="careers" className="w-full bg-[#FAFAFA] py-20 lg:py-24">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4 text-3xl font-bold text-[#7C3AED] sm:text-4xl md:text-5xl"
                    >
                        Grow in Your Career
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg"
                    >
                        Join an amazing bunch of people who work behind the scenes to make HudHud
                        happen. Build your career with purpose, flexibility, and growth.
                    </motion.p>
                </div>

                {/* Hero Card with Gradient Overlay */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="relative overflow-hidden rounded-[32px] shadow-2xl">
                        {/* Background Image */}
                        <div className="relative h-[300px] sm:h-[400px]">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=400&fit=crop"
                                alt="Team working together"
                                className="h-full w-full object-cover"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED]/90 via-[#B8366D]/80 to-[#EE4D2D]/90"></div>
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                            <h3 className="mb-3 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                                Be Part of Something Great
                            </h3>
                            <p className="text-base text-white/90 sm:text-lg">
                                Every delivery makes a difference
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Open Opportunities */}
                <div>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 text-center text-2xl font-bold text-[#7C3AED] sm:text-3xl"
                    >
                        Open Opportunities
                    </motion.h3>

                    {/* Opportunity Cards */}
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {opportunities.map((opportunity, index) => (
                            <motion.div
                                key={opportunity.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group rounded-[24px] bg-white p-8 shadow-sm transition-all hover:shadow-lg border border-gray-100"
                            >
                                {/* Icon */}
                                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FEE2E2]">
                                    <opportunity.icon className="h-7 w-7 text-[#EE4D2D]" />
                                </div>

                                {/* Title */}
                                <h4 className="mb-3 text-xl font-bold text-[#7C3AED]">
                                    {opportunity.title}
                                </h4>

                                {/* Description */}
                                <p className="mb-6 text-sm leading-relaxed text-gray-600">
                                    {opportunity.description}
                                </p>

                                {/* Apply Link */}
                                <a
                                    href="#"
                                    className="inline-flex items-center text-sm font-semibold text-[#EE4D2D] transition-colors hover:text-[#7C3AED]"
                                >
                                    Apply Now →
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Why Join HudHud */}
                <div className="mt-20">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 text-center text-2xl font-bold text-[#7C3AED] sm:text-3xl"
                    >
                        Why Join HudHud?
                    </motion.h3>

                    {/* Benefits */}
                    <div className="mb-12 grid gap-6 sm:grid-cols-3">
                        {[
                            {
                                icon: "⏰",
                                title: "Flexible Schedule",
                                description: "Work when you want, earn what you need",
                            },
                            {
                                icon: "💰",
                                title: "Competitive Pay",
                                description: "Fair earnings with bonuses and incentives",
                            },
                            {
                                icon: "❤️",
                                title: "Great Culture",
                                description: "Join a supportive and diverse team",
                            },
                        ].map((benefit, index) => (
                            <motion.div
                                key={benefit.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="rounded-[20px] bg-white p-6 shadow-sm border border-gray-100"
                            >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9E3F8] text-2xl">
                                    {benefit.icon}
                                </div>
                                <h4 className="mb-2 text-lg font-bold text-[#7C3AED]">
                                    {benefit.title}
                                </h4>
                                <p className="text-sm text-gray-600">{benefit.description}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Testimonials */}
                    <div className="mb-12 grid gap-6 sm:grid-cols-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="rounded-[20px] bg-white p-8 shadow-sm"
                        >
                            <p className="mb-6 text-base leading-relaxed text-gray-700">
                                "Working with HudHud has given me the flexibility to earn while
                                managing my studies. The team is supportive and the pay is fair."
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#EE4D2D] to-[#7C3AED] text-sm font-bold text-white">
                                    AM
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-900">Ahmed M.</div>
                                    <div className="text-xs text-gray-600">Delivery Rider</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="rounded-[20px] bg-white p-8 shadow-sm"
                        >
                            <p className="mb-6 text-base leading-relaxed text-gray-700">
                                "I love helping customers solve problems. Every day is different, and
                                I feel valued as part of the HudHud family."
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#EE4D2D] text-sm font-bold text-white">
                                    ST
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-900">Sara T.</div>
                                    <div className="text-xs text-gray-600">Customer Support</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* CTA Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#EE4D2D] via-[#B8366D] to-[#7C3AED] p-12 text-center shadow-xl"
                    >
                        <div className="relative z-10">
                            <h3 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
                                Start Your Journey with HudHud
                            </h3>
                            <p className="mb-8 text-base text-white/90 sm:text-lg">
                                Apply today and become part of our growing team
                            </p>
                            <button className="rounded-xl bg-white px-8 py-3 font-semibold text-[#EE4D2D] shadow-lg transition-all hover:shadow-xl">
                                View All Positions
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
