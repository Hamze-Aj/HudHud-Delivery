import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, variant = "default" }: { className?: string; variant?: "default" | "white" }) {
    const isWhite = variant === "white";

    return (
        <Link href="/" className={cn("flex flex-col items-center leading-none", className)}>
            <div className={cn(
                "flex items-center text-3xl font-extrabold italic tracking-tight",
                isWhite ? "text-white" : "text-secondary"
            )}>
                <span>HUD</span>
                <span className={isWhite ? "text-white/80" : "text-secondary/80"}>HUD</span>
            </div>
            <span className={cn(
                "text-[10px] font-semibold tracking-widest italic uppercase -mt-1",
                isWhite ? "text-gray-400" : "text-[#9ca3af]"
            )}>
                home delivery
            </span>
        </Link>
    );
}
