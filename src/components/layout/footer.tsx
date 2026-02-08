"use client";

import Link from "next/link";
import { Logo } from "@/components/layout/logo";

const footerLinks = {
    services: [
        { label: "Delivery", href: "#services" },
        { label: "Courier", href: "#services" },
        { label: "Taxi", href: "#services" },
        { label: "Home Services", href: "#services" },
    ],
    company: [
        { label: "About Us", href: "#about" },
        { label: "Careers", href: "#careers" },
        { label: "Contact", href: "#contact" },
        { label: "For Business", href: "#for-business" },
    ],
    legal: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Cookie Policy", href: "#" },
        { label: "Partners", href: "#partners" },
    ],
};

export function Footer() {
    return (
        <footer className="w-full bg-[#1A1F2E] py-12 text-white">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Logo and Tagline */}
                    <div>
                        <div className="mb-4">
                            <Logo variant="white" />
                        </div>
                        <p className="text-sm leading-relaxed text-gray-400">
                            Your all-in-one platform for delivery, mobility, and home services
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="mb-4 text-base font-bold text-white">Services</h3>
                        <ul className="space-y-3">
                            {footerLinks.services.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="mb-4 text-base font-bold text-white">Company</h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="mb-4 text-base font-bold text-white">Legal</h3>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-12 border-t border-gray-700 pt-8 text-center">
                    <p className="text-sm text-gray-400">
                        © 2025 HudHud. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
