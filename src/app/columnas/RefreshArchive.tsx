"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RefreshArchive() {
    const router = useRouter();

    useEffect(() => {
        function refreshOnReturn() {
            if (document.visibilityState === "visible") router.refresh();
        }

        function refreshRestoredPage(event: PageTransitionEvent) {
            if (event.persisted) router.refresh();
        }

        document.addEventListener("visibilitychange", refreshOnReturn);
        window.addEventListener("pageshow", refreshRestoredPage);
        return () => {
            document.removeEventListener("visibilitychange", refreshOnReturn);
            window.removeEventListener("pageshow", refreshRestoredPage);
        };
    }, [router]);

    return null;
}
