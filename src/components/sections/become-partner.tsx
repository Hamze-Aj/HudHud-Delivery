"use client";

import { Users, TrendingUp, Store } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
    {
        icon: Users,
        title: "Reach More Customers",
        description:
            "We have thousands of hungry customers in your area waiting to order from you.",
        color: "#EE4D2D",
    },
    {
        icon: TrendingUp,
        title: "Earn More Money",
        description:
            "We'll help you serve more customers without adding chairs to your restaurant.",
        color: "#EE4D2D",
    },
    {
        icon: Store,
        title: "Grow Your Business",
        description:
            "Increase sales, reach more customers and market your business better.",
        color: "#EE4D2D",
    },
];

const steps = [
    {
        number: 1,
        title: "Customer Orders",
        description: "The customer places an order through the HudHud app",
        color: "#7C3AED",
    },
    {
        number: 2,
        title: "You Prepare",
        description: "You will receive a notification to start preparing the order",
        color: "#EE4D2D",
    },
    {
        number: 3,
        title: "We Deliver",
        description: "A HudHud rider will be along shortly to pick up the order and deliver it to the customer",
        color: "#EE4D2D",
    },
    {
        number: 4,
        title: "Track Your Growth",
        description: "Track your sales, monitor orders, invest in marketing from your partner portal",
        color: "#7C3AED",
    },
];

export function BecomePartner() {
    return (
        <section className="w-full bg-white py-20 lg:py-24">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-3 inline-block rounded-full bg-[#FEE2E2] px-4 py-1.5 text-sm font-medium text-[#EE4D2D]"
                    >
                        For Partners
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mb-4 text-3xl font-bold text-[#7C3AED] sm:text-4xl md:text-5xl"
                    >
                        Become a Partner
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mx-auto max-w-2xl text-base text-gray-600 sm:text-lg"
                    >
                        Reach more customers & achieve remarkable growth. Write your next chapter
                        with HudHud.
                    </motion.p>
                </div>

                {/* Benefits */}
                <div className="mb-20 grid gap-8 sm:grid-cols-3">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={benefit.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center text-center"
                        >
                            {/* Icon */}
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-[#FEE2E2]">
                                <benefit.icon className="h-8 w-8 text-[#EE4D2D]" />
                            </div>

                            {/* Title */}
                            <h3 className="mb-2 text-lg font-bold text-[#7C3AED]">
                                {benefit.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-gray-600">{benefit.description}</p>
                        </motion.div>
                    ))}
                </div>

                {/* How We'll Work Together */}
                <div>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 text-center text-2xl font-bold sm:text-3xl"
                    >
                        <span className="text-[#7C3AED]">How We'll </span>
                        <span className="text-[#EE4D2D]">Work Together</span>
                    </motion.h3>

                    {/* Steps */}
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative rounded-[24px] bg-white p-6 shadow-sm transition-all hover:shadow-lg border border-gray-100"
                            >
                                {/* Number Badge */}
                                <div
                                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl font-bold text-white"
                                    style={{ backgroundColor: step.color }}
                                >
                                    {step.number}
                                </div>

                                {/* Title */}
                                <h4 className="mb-2 text-base font-bold text-[#7C3AED]">
                                    {step.title}
                                </h4>

                                {/* Description */}
                                <p className="text-sm leading-relaxed text-gray-600">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Testimonial Section */}
                <div className="mt-20">
                    <div className="grid items-center gap-12 lg:grid-cols-2">
                        {/* Restaurant Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="order-2 lg:order-1"
                        >
                            <div className="overflow-hidden rounded-[32px] shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=1000&fit=crop"
                                    alt="Busy restaurant interior"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </motion.div>

                        {/* Testimonial */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="order-1 lg:order-2"
                        >
                            <div className="rounded-[24px] bg-gradient-to-br from-pink-50 to-purple-50 p-8 sm:p-12">
                                <p className="mb-6 text-lg leading-relaxed text-gray-700 sm:text-xl">
                                    "I left full time job to support my family business. Food delivery
                                    becomes one of our new financial channel"
                                </p>
                                <div className="text-sm">
                                    <div className="font-bold text-gray-900">Restaurant Owner</div>
                                    <div className="text-gray-600">Local Cuisine Restaurant</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* CTA Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20"
                >
                    <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#EE4D2D] via-[#B8366D] to-[#7C3AED] p-12 text-center shadow-xl">
                        <div className="relative z-10">
                            <h3 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
                                Ready to Partner with Us?
                            </h3>
                            <p className="mb-8 text-base text-white/90 sm:text-lg">
                                Join hundreds of successful partners already growing their business with HudHud
                            </p>
                            <div className="mb-4 flex flex-wrap items-center justify-center gap-4">
                                <button className="rounded-xl bg-white px-8 py-3 font-semibold text-[#EE4D2D] shadow-lg transition-all hover:shadow-xl">
                                    Register Now
                                </button>
                                <button className="rounded-xl border-2 border-white bg-transparent px-8 py-3 font-semibold text-white transition-all hover:bg-white hover:text-[#7C3AED]">
                                    Learn More
                                </button>
                            </div>
                            <p className="text-sm text-white/80">
                                Have questions? <span className="underline">Contact our partner team</span>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
