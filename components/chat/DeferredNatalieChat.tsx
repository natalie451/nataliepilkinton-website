"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { quietLeadPaths } from "@/lib/content/squeeze";

const NatalieChat = dynamic(() => import("@/components/chat/NatalieChat").then((mod) => mod.NatalieChat), {
  ssr: false,
});

/** Loads the chat widget after the page is idle so it is not in the first JavaScript download. */
export function DeferredNatalieChat() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setReady(true));
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  if ((quietLeadPaths as readonly string[]).includes(pathname)) return null;
  if (!ready) return null;
  return <NatalieChat />;
}
