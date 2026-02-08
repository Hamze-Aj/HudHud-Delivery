"use client";

import {
    FileText,
    Package,
    Truck,
    BarChart3,
    Building2,
    Target,
    CreditCard,
    TrendingUp,
    Shield,
} from "lucide-react";
import { motion } from "framer-motion";

const workflowSteps = [
    {
        icon: FileText,
        title: "Partner Creates Account",
        description: "Sign up and configure your enterprise account",
    },
    {
        icon: Package,
        title: "Place Orders",
        description: "Create and manage delivery orders via portal",
    },
    {
        icon: Truck,
        title: "We Deliver",
        description: "HudHud riders deliver with real-time tracking",
    },
    {
        icon: BarChart3,
        title: "Track & Analyze",
        description: "Monitor performance and settlements",
    },
];

const features = [
    {
        icon: Building2,
        title: "Partner Account Management",
        description:
            "Banks, e-commerce, and merchants create their own accounts with role-based access for branches, HQ, and finance teams.",
        color: "#7C3AED",
        bgColor: "#E9E3F8",
    },
    {
        icon: Target,
        title: "Order Management",
        description:
            "Place orders from branch to customer, ATM to location, office to home. Track every delivery in real-time.",
        color: "#7C3AED",
        bgColor: "#E9E3F8",
    },
    {
        icon: CreditCard,
        title: "Payment & Settlement",
        description:
            "Integrated payment options including bank transfers, wallets, COD, invoices, and monthly billing.",
        color: "#7C3AED",
        bgColor: "#E9E3F8",
    },
    {
        icon: TrendingUp,
        title: "Delivery Operations",
        description:
            "Automated rider assignment, route optimization, and proof of delivery with signatures.",
        color: "#7C3AED",
        bgColor: "#E9E3F8",
    },
    {
        icon: BarChart3,
        title: "Reports & Analytics",
        description:
            "Complete order history, settlement reports, SLA tracking, and performance metrics.",
        color: "#7C3AED",
        bgColor: "#E9E3F8",
    },
    {
        icon: Shield,
        title: "Enterprise Security",
        description:
            "Bank-level security with compliance, data encryption, and audit trails for all transactions.",
        color: "#7C3AED",
        bgColor: "#E9E3F8",
    },
];

export function PartnerPortal() {
    return (
        <section id="partners" className="w-full bg-[#FAFAFA] py-20 lg:py-24">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-3 inline-block rounded-full bg-[#E9E3F8] px-4 py-1.5 text-sm font-medium text-[#7C3AED]"
                    >
                        Enterprise Solutions
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mb-6 text-3xl font-bold text-[#7C3AED] sm:text-4xl md:text-5xl"
                    >
                        Partner Logistics Portal
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg"
                    >
                        Industry-ready B2B delivery management for banks, e-commerce platforms,
                        and corporate partners. Manage orders, track deliveries, and streamline
                        operations—all in one powerful platform.
                    </motion.p>
                </div>

                {/* How We'll Work Together */}
                <div className="mb-20">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 text-center text-2xl font-bold sm:text-3xl"
                    >
                        <span className="text-[#7C3AED]">How We'll </span>
                        <span className="text-[#EE4D2D]">Work Together</span>
                    </motion.h3>

                    {/* Workflow Steps */}
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {workflowSteps.map((step, index) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center text-center"
                            >
                                {/* Icon */}
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-[#FEE2E2]">
                                    <step.icon className="h-8 w-8 text-[#EE4D2D]" />
                                </div>

                                {/* Title */}
                                <h4 className="mb-2 text-base font-bold text-[#7C3AED]">
                                    {step.title}
                                </h4>

                                {/* Description */}
                                <p className="text-sm text-gray-600">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Feature Cards */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group rounded-[24px] bg-white p-8 shadow-sm transition-all hover:shadow-lg"
                        >
                            {/* Icon */}
                            <div
                                className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl"
                                style={{ backgroundColor: feature.bgColor }}
                            >
                                <feature.icon className="h-7 w-7" style={{ color: feature.color }} />
                            </div>

                            {/* Title */}
                            <h4 className="mb-3 text-lg font-bold text-[#7C3AED]">
                                {feature.title}
                            </h4>

                            {/* Description */}
                            <p className="text-sm leading-relaxed text-gray-600">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Perfect For Section */}
                <div className="mt-20">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 text-center text-2xl font-bold text-[#7C3AED] sm:text-3xl"
                    >
                        Perfect For
                    </motion.h3>

                    {/* Use Cases Grid */}
                    <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            "Bank ATM card delivery",
                            "E-commerce order fulfillment",
                            "Branch-to-customer deliveries",
                            "Inter-office logistics",
                            "Merchant inventory transfers",
                            "Corporate document delivery",
                        ].map((useCase, index) => (
                            <motion.div
                                key={useCase}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
                            >
                                <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#EE4D2D]"></div>
                                <span className="text-sm text-gray-700">{useCase}</span>
                            </motion.div>
                        ))}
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
                                Ready to Scale Your Logistics?
                            </h3>
                            <p className="mb-8 text-base text-white/90 sm:text-lg">
                                Join leading banks and enterprises using HudHud's Partner Logistics Portal
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-4">
                                <button className="rounded-xl bg-white px-8 py-3 font-semibold text-[#EE4D2D] shadow-lg transition-all hover:shadow-xl">
                                    Request Demo
                                </button>
                                <button className="rounded-xl border-2 border-white bg-transparent px-8 py-3 font-semibold text-white transition-all hover:bg-white hover:text-[#7C3AED]">
                                    View Pricing
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
