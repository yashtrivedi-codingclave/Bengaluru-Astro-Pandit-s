import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { PujaVideoGrid } from "@/components/shared/PujaVideoGrid";
import { siteConfig } from "@/config/site";
import { generateQuickWhatsAppUrl } from "@/lib/whatsapp";

const contactButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7b1828]";

export function PujaVideosSection() {
  return (
    <section className="bg-[#fcf8f0] py-16 sm:py-20 px-4 sm:px-6 border-b-[1.5px] border-[#d4c2a5]">
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-2 mb-2 text-sm text-[#b89768]">
            <span>🪔</span>
            <span className="text-2xl font-black text-[#b89768]">ॐ</span>
            <span>🪔</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#7b1828] font-serif mb-4">
            Watch Our Puja Ceremonies
          </h2>
          <p className="text-sm sm:text-base text-[#4b3e2f] leading-relaxed">
            Glimpses of pujas performed by our pandits for families across Bengaluru.
          </p>
        </div>

        <PujaVideoGrid />

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className={`${contactButtonClass} bg-[#7b1828] hover:bg-[#5a1020]`}
          >
            <Phone className="size-4" aria-hidden="true" />
            Call Now
          </a>
          <a
            href={generateQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${contactButtonClass} bg-[#137343] hover:bg-[#0e5833]`}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>

        <div className="mt-4 flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center gap-1.5 text-sm font-bold text-[#7b1828] hover:text-[#b3002d] hover:underline px-4 py-3"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
