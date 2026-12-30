"use client";

import { useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  RelocationGuideForm,
  relocationGuideIsUnlocked,
  subscribeRelocationGuide,
} from "@/components/relocation/RelocationGuideForm";
import { relocationGuidePath, relocationHubPath } from "@/lib/content/relocation";
import { siteConfig } from "@/lib/data/navigation";

export function RelocationGuideGate({ children }: { children: ReactNode }) {
  const unlocked = useSyncExternalStore(subscribeRelocationGuide, relocationGuideIsUnlocked, () => false);

  if (unlocked) {
    return (
      <div className="flex flex-col gap-xl">
        <div className="bg-white border-l-4 border-blue p-lg rounded-xs">
          <p className="mb-0 text-navy">
            Thank you. Here is your North Houston relocation guide. Natalie will also follow up at the email or phone
            you sent. Call or text Natalie at {siteConfig.phone} if you want to talk first.
          </p>
        </div>
        {children}
        <p className="mb-0">
          <Link href={relocationHubPath} className="font-semibold text-blue underline underline-offset-2">
            Back to the relocation hub
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-[32rem] rounded-none border border-gray-light border-t-2 border-t-blue bg-white p-lg">
      <h2 className="mt-0">Get the guide</h2>
      <p className="text-gray-dark">
        Enter your details and the guide opens on this page. It is a web page, not a PDF download.
      </p>
      <RelocationGuideForm sourcePath={relocationGuidePath} />
    </div>
  );
}
