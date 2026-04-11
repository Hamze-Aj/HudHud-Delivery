import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className, variant = "default" }: { className?: string; variant?: "default" | "white" }) {
    return (
        <Link href="/" className={cn("flex items-center", className)}>
            <Image
                src="/deliveryLogo.png"
                alt="HudHud Delivery Logo"
                width={140}
                height={48}
                className={cn(
                    "object-contain",
                    variant === "white" ? "brightness-0 invert" : ""
                )}
                priority
            />
        </Link>
    );
}
