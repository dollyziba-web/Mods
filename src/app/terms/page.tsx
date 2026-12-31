import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for ZIBA Minecraft Development Studio.",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-[#080B0A]">
      <div className="mx-auto max-w-3xl px-6 lg:px-8 space-y-6">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
          Legal
        </span>
        <h1 className="font-heading text-4xl font-bold text-[#F1F5F2]">
          Terms of Service
        </h1>
        <p className="text-sm text-[#929D96] leading-relaxed">
          All custom Minecraft modpack development, optimization, debugging,
          custom mod engineering, and server configuration services provided by
          ZIBA are scoped and agreed upon in writing prior to project
          commencement.
        </p>
        <p className="text-sm text-[#929D96] leading-relaxed">
          Concept projects showcased on this website are architectural
          demonstrations and do not represent third-party commercial endorsements.
          Minecraft is a trademark of Mojang AB; ZIBA is an independent
          development studio and is not affiliated with Mojang AB or Microsoft.
        </p>
        <p className="text-sm text-[#929D96] leading-relaxed">
          Questions regarding project terms can be directed to{" "}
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
