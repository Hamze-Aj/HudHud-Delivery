"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function StickyChat() {
    return (
        <div className="fixed bottom-6 right-6 z-50">
            <Button
                size="icon"
                className="h-14 w-14 rounded-full bg-[#00C853] shadow-lg hover:bg-[#00C853]/90 text-white transition-transform hover:scale-105"
            >
                <MessageCircle className="h-7 w-7" />
                <span className="sr-only">Chat with us</span>
            </Button>
        </div>
    );
}
