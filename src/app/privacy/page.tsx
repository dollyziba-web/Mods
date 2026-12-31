import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for ZIBA Minecraft Development Studio.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-[#080B0A]">
      <div className="mx-auto max-w-3xl px-6 lg:px-8 space-y-6">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
          Legal
        </span>
        <h1 className="font-heading text-4xl font-bold text-[#F1F5F2]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#929D96] leading-relaxed">
          ZIBA collects only the information you voluntarily submit through our
          project inquiry form or direct email correspondence (such as your
          name, email address, and project details).
        </p>
        <p className="text-sm text-[#929D96] leading-relaxed">
          Submitted information is used solely to evaluate your project
          requirements, communicate with you, and deliver requested development
          services. We do not sell, rent, or share your contact details or
          project files with third parties.
        </p>
        <p className="text-sm text-[#929D96] leading-relaxed">
          For any privacy-related questions or deletion requests, contact{" "}
          <a
            href="mailto:zibadigital15@gmail.com"
            className="text-[#36D17C] underline underline-offset-4"
          >
            zibadigital15@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
