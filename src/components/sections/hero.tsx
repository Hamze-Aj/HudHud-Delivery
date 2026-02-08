"use client";

import { motion } from "framer-motion";
import { MoveRight, Phone, Apple } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_bottom_right,#4C1D95_0%,#EE4D2D_40%)] px-4 py-12 sm:px-6 lg:px-8">
            {/* Content Container */}
            <div className="container relative z-10 mx-auto max-w-7xl">
                <div className="flex flex-col-reverse items-center justify-between gap-12 lg:flex-row lg:gap-8">

                    {/* Left Side: Content */}
                    <div className="flex w-full flex-col items-center text-center lg:mt-0 lg:w-[60%] lg:items-start lg:text-left">

                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="mb-8 inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-sm sm:mb-12"
                        >
                            <span className="mr-2 text-lg">🚀</span>
                            <span className="text-sm font-medium text-white">Your Complete Delivery Solution</span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="mb-6 flex flex-col text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl lg:mb-8"
                        >
                            <span>All-in-One</span>
                            <span>Delivery &</span>
                            <span>Mobility</span>
                            <span>Platform</span>
                        </motion.h1>

                        {/* Subtext */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="mb-8 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl lg:mb-12"
                        >
                            From groceries to taxi rides, from courier services to home repairs – everything you need, delivered with speed and care.
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex w-full flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
                        >
                            <Button
                                size="lg"
                                className="h-14 w-full rounded-full bg-white px-8 text-black hover:bg-white/90 sm:w-auto"
                                asChild
                            >
                                <Link href="#">
                                    <svg
                                        viewBox="0 0 384 512"
                                        fill="currentColor"
                                        className="mr-2 h-5 w-5"
                                    >
                                        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 46.9 104.2 80 102.5 23.3-1.2 32.8-15.1 63.8-15.1 30.6 0 37.9 15.3 64.9 15.3 36.7 0 66.8-51.2 78.4-78.4-53.8-14.7-65.7-44.6-67-109.8zM250.2 74.4c18.9-22 30.3-51.2 26.9-81.8-29.3 2-63.3 19.7-83.3 43.1-19.3 22.3-33.1 53-29.2 81.2 33.1 1.6 63.3-19.7 85.6-42.5z" />
                                    </svg>
                                    <span className="font-semibold">Download on App Store</span>
                                </Link>
                            </Button>

                            <Button
                                size="lg"
                                variant="outline"
                                className="h-14 w-full rounded-full border-white bg-transparent px-8 text-white hover:bg-white/10 hover:text-white sm:w-auto"
                                asChild
                            >
                                <Link href="#">
                                    <Phone className="mr-2 h-5 w-5" />
                                    <span className="font-semibold">Get it on Google Play</span>
                                </Link>
                            </Button>
                        </motion.div>

                    </div>

                    {/* Right Side: Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full max-w-md lg:w-[45%] lg:max-w-none"
                    >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/20 shadow-2xl">
                            <Image
                                src="/hero-image.png"
                                alt="Delivery Service"
                                fill
                                className="object-cover grayscale" // Using grayscale to ensure B&W effect if image isn't perfectly B&W
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                priority
                            />
                            {/* Optional overlay to ensure contrast or matching tint if needed, but keeping clean for now as per instructions */}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
