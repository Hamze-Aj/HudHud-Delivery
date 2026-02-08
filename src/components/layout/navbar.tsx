"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
    { name: "Services", href: "#services" },
    { name: "For Business", href: "#for-business" },
    { name: "Partners", href: "#partners" },
    { name: "Careers", href: "#careers" },
    { name: "Contact", href: "#contact" },
];

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLinkClick = () => {
        setMobileMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
            <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Logo />

                {/* Desktop Navigation */}
                <nav className="hidden gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-700 hover:text-[#EE4D2D] transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <Button className="hidden rounded-full bg-[#EE4D2D] px-8 font-bold text-white hover:bg-[#EE4D2D]/90 md:inline-flex">
                        Get Started
                    </Button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-gray-700 hover:text-[#EE4D2D]"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t bg-white">
                    <nav className="container mx-auto flex flex-col px-4 py-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={handleLinkClick}
                                className="py-3 text-base font-medium text-gray-700 hover:text-[#EE4D2D] transition-colors border-b border-gray-100 last:border-0"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Button className="mt-4 w-full rounded-full bg-[#EE4D2D] px-8 py-3 font-bold text-white hover:bg-[#EE4D2D]/90">
                            Get Started
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    );
}
