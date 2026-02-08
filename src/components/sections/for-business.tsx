"use client";

import { Utensils, CreditCard, TrendingUp, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const occasions = [
    { id: "office", label: "Meals in the office" },
    { id: "after-hours", label: "Meals after hours" },
    { id: "home", label: "Meals at home" },
    { id: "meetings", label: "Client meetings" },
    { id: "remote", label: "Remote employees" },
];

const features = [
    {
        icon: Utensils,
        title: "Meal Programs",
        description:
            "Create weekly or monthly meal stipends for your employees. Easy to set restrictions on time, location, and meal budget.",
        color: "#EE4D2D",
    },
    {
        icon: CreditCard,
        title: "Gift Cards",
        description:
            "Show appreciation for clients and employees with instant digital gift cards for rides and meals that never expire.",
        color: "#EE4D2D",
    },
    {
        icon: TrendingUp,
        title: "Budget Control",
        description:
            "Set spending limits, track usage, and manage employee meal allowances all from one dashboard.",
        color: "#EE4D2D",
    },
];

export function ForBusiness() {
    const [selectedOccasion, setSelectedOccasion] = useState("office");

    return (
        <section id="for-business" className="w-full bg-white py-20 lg:py-24">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="mb-20 grid items-center gap-12 lg:grid-cols-2">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="mb-4 inline-block rounded-full bg-[#FEE2E2] px-4 py-1.5 text-sm font-medium text-[#EE4D2D]">
                            For Businesses
                        </div>
                        <h2 className="mb-6 text-3xl font-bold text-[#7C3AED] sm:text-4xl md:text-5xl lg:text-6xl">
                            Fuel Your Business with Great Food
                        </h2>
                        <p className="mb-8 text-base leading-relaxed text-gray-600 sm:text-lg">
                            Treat employees and clients to corporate meals. Simplify food delivery
                            that's customizable to your business, whether you want to provide meals
                            in the office, for remote workers, or at a customer meeting.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="rounded-xl bg-gradient-to-r from-[#EE4D2D] to-[#7C3AED] px-8 py-3 font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:shadow-purple-500/30">
                                Get Started Now
                            </button>
                            <button className="rounded-xl border-2 border-[#7C3AED] bg-white px-8 py-3 font-semibold text-[#7C3AED] transition-all hover:bg-[#7C3AED] hover:text-white">
                                Contact Sales
                            </button>
                        </div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="overflow-hidden rounded-[32px] shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
                                alt="Business meeting with food"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </motion.div>
                </div>

                {/* Business Meals Section */}
                <div className="mb-16">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-8 text-center text-2xl font-bold text-[#7C3AED] sm:text-3xl"
                    >
                        Business Meals for Any Occasion
                    </motion.h3>

                    {/* Occasion Pills */}
                    <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
                        {occasions.map((occasion, index) => (
                            <motion.button
                                key={occasion.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => setSelectedOccasion(occasion.id)}
                                className={`flex items-center gap-2 rounded-full border-2 px-5 py-2.5 text-sm font-medium transition-all ${selectedOccasion === occasion.id
                                    ? "border-[#EE4D2D] bg-[#FEE2E2] text-[#EE4D2D]"
                                    : "border-gray-200 bg-white text-gray-600 hover:border-[#EE4D2D]/30 hover:bg-[#FEE2E2]/30"
                                    }`}
                            >
                                <CheckCircle2 className="h-4 w-4" />
                                {occasion.label}
                            </motion.button>
                        ))}
                    </div>

                    {/* Feature Cards */}
                    <div className="grid gap-6 md:grid-cols-3">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group rounded-[24px] bg-white p-8 shadow-sm transition-all hover:shadow-lg border border-gray-100"
                            >
                                {/* Icon */}
                                <div
                                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl"
                                    style={{ backgroundColor: `${feature.color}15` }}
                                >
                                    <feature.icon
                                        className="h-7 w-7"
                                        style={{ color: feature.color }}
                                    />
                                </div>

                                {/* Title */}
                                <h4 className="mb-3 text-xl font-bold text-[#7C3AED]">
                                    {feature.title}
                                </h4>

                                {/* Description */}
                                <p className="text-sm leading-relaxed text-gray-600">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Testimonial Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto max-w-4xl"
                >
                    <div className="rounded-[24px] bg-gradient-to-br from-pink-50 to-purple-50 p-8 sm:p-12 text-center shadow-sm">
                        <p className="mb-6 text-lg leading-relaxed text-gray-700 sm:text-xl">
                            "Being able to add one corporate card was a huge relief, not only for the employees but also for people approving expenses."
                        </p>
                        <div className="text-sm font-semibold text-gray-600">
                            <span className="text-gray-900">Corporate Manager</span>, Tech Company
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
