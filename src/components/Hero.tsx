"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const { t, lang } = useLanguage();

  const scrollToCatalogue = () => {
    document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPromos = () => {
    document.getElementById("promos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-[100dvh] min-h-[560px] w-full flex items-center justify-center overflow-hidden bg-white dark:bg-[#080808] transition-colors duration-300">
      {/* Background image with subtle dark editorial gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/60 to-white dark:from-[#080808]/75 dark:via-[#080808]/55 dark:to-[#080808] z-10 transition-colors duration-300" />
        <Image
          src="/images/hero.webp"
          alt="Top Top Parfums"
          fill
          className="object-cover object-center opacity-25 dark:opacity-40"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-5 max-w-3xl mx-auto w-full">
        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-5"
        >
          <span className="w-2 h-2 rounded-full bg-gold" />
          <span className="text-[11px] uppercase tracking-[0.22em] text-gold font-medium">
            {lang === "ar" ? "عطور أصلية" : "PARFUMS AUTHENTIQUES"}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h1
            className="text-[clamp(3.25rem,12vw,6.75rem)] font-serif leading-[0.9] tracking-[0.04em] mb-2 text-black dark:text-white-warm"
            dir="ltr"
          >
            TOP TOP
          </h1>

          <h2 className="text-[clamp(1.1rem,3.5vw,1.75rem)] font-sans text-black/65 dark:text-[#8A847E] mb-6 leading-tight">
            {t("heroSubtitle")}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-sm md:text-base text-black/65 dark:text-[#8A847E] max-w-md mb-8 font-normal leading-relaxed"
        >
          {t("heroDesc")}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xs sm:max-w-none sm:justify-center"
        >
          <button
            onClick={scrollToCatalogue}
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-gold text-[#080808] font-bold uppercase tracking-[0.16em] text-[11px] hover:bg-gold-light transition-colors"
          >
            {t("exploreCollection")}
          </button>

          <button
            onClick={scrollToPromos}
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 border border-black/20 dark:border-white/15 text-black/80 dark:text-white-warm font-medium uppercase tracking-[0.14em] text-[11px] hover:border-gold hover:text-gold transition-colors"
          >
            {t("exclusiveOffers")}
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToCatalogue}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 cursor-pointer"
        aria-label="Scroll down"
      >
        <span className="text-black/40 dark:text-[#5A5550] text-[10px] uppercase tracking-[0.22em]">
          {t("scroll")}
        </span>
        <ChevronDown size={15} className="text-gold" />
      </button>
    </section>
  );
}
