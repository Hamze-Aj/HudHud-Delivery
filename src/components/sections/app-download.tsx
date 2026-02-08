"use client";

import { Package, Bike, Car, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const services = [
    { icon: Package, label: "Delivery" },
    { icon: Bike, label: "Courier" },
    { icon: Car, label: "Taxi" },
    { icon: Wrench, label: "Services" },
];

export function AppDownload() {
    return (
        <section className="w-full bg-gradient-to-br from-gray-50 to-gray-100 py-20 lg:py-24">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-[32px] bg-white shadow-2xl">
                    <div className="grid items-center gap-12 lg:grid-cols-2">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="p-8 sm:p-12 lg:p-16"
                        >
                            <div className="mb-4 inline-block rounded-full bg-[#FEE2E2] px-4 py-1.5 text-sm font-medium text-[#EE4D2D]">
                                Available Now
                            </div>
                            <h2 className="mb-6 text-3xl font-bold text-[#7C3AED] sm:text-4xl md:text-5xl">
                                Get all these services in one app
                            </h2>
                            <p className="mb-8 text-base leading-relaxed text-gray-600 sm:text-lg">
                                Download HudHud today and experience the convenience of having
                                delivery, courier, taxi, and home services all at your fingertips.
                            </p>

                            {/* App Store Buttons */}
                            <div className="mb-8 flex flex-wrap gap-4">
                                <a
                                    href="#"
                                    className="flex items-center gap-3 rounded-xl bg-black px-6 py-3 text-white transition-all hover:bg-gray-800"
                                >
                                    <svg
                                        className="h-8 w-8"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                    </svg>
                                    <div className="text-left">
                                        <div className="text-xs">Download on the</div>
                                        <div className="text-lg font-semibold">App Store</div>
                                    </div>
                                </a>
                                <a
                                    href="#"
                                    className="flex items-center gap-3 rounded-xl bg-black px-6 py-3 text-white transition-all hover:bg-gray-800"
                                >
                                    <svg
                                        className="h-8 w-8"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                    </svg>
                                    <div className="text-left">
                                        <div className="text-xs">Get it on</div>
                                        <div className="text-lg font-semibold">Google Play</div>
                                    </div>
                                </a>
                            </div>

                            {/* Service Icons */}
                            <div className="grid grid-cols-2 gap-4">
                                {services.map((service, index) => (
                                    <motion.div
                                        key={service.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-center gap-3 rounded-xl bg-[#FEE2E2] p-3"
                                    >
                                        <service.icon className="h-5 w-5 text-[#EE4D2D]" />
                                        <span className="text-sm font-medium text-gray-700">
                                            {service.label}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative h-full min-h-[400px] bg-gradient-to-br from-pink-100 to-purple-100 p-8 lg:p-12"
                        >
                            <div className="flex h-full items-center justify-center">
                                <div className="relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=800&fit=crop"
                                        alt="HudHud app on phone"
                                        className="h-auto w-full max-w-[300px] rounded-[32px] shadow-2xl"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
