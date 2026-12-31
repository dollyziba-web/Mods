import type { Metadata } from "next";
import React, { Suspense } from "react";
import { Mail, Clock, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a Minecraft modpack development, optimization, debugging, or server engineering project with ZIBA.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-[#080B0A]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D17C]">
                Project Inquiry
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#F1F5F2] leading-[1.06]">
                LET&apos;S DISCUSS
                <br />
                YOUR NEXT PROJECT.
              </h1>
              <p className="text-base text-[#929D96] leading-relaxed">
                Tell us what you&apos;re building, what challenges you&apos;re
                facing and what you need help with.
              </p>
            </div>

            <div className="p-6 rounded-sm bg-[#101613] border border-[#25332B] space-y-5">
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929D96]">
                  Official Contact Email
                </span>
                <div>
                  <a
                    href="mailto:zibadigital15@gmail.com"
                    className="inline-flex items-center gap-2.5 text-base font-medium text-[#F1F5F2] hover:text-[#36D17C] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#36D17C]" />
                    zibadigital15@gmail.com
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-[#25332B] space-y-3 text-sm text-[#929D96]">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#36D17C] shrink-0 mt-0.5" />
                  <span>
                    Custom quotes are tailored to project scope, modpack
                    complexity, and timeline.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#36D17C] shrink-0 mt-0.5" />
                  <span>
                    Your project details, modlists, and server configurations
                    are kept strictly confidential.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="p-10 rounded-sm bg-[#101613] border border-[#25332B] text-sm text-[#929D96]">
                  Loading inquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
