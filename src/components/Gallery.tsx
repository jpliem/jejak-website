"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";
import type { TranslationKey } from "@/lib/i18n";

interface GalleryItem {
  src: string;
  alt: string;
  captionKey: TranslationKey;
}

const items: GalleryItem[] = [
  { src: "/gallery/range.jpeg", alt: "Route plaque, terrain block, and hexagon souvenir together", captionKey: "galleryCap1" },
  { src: "/gallery/hexagon.jpeg", alt: "Hexagonal 3D route plaque beside a phone showing the Strava route", captionKey: "galleryCap2" },
  { src: "/gallery/terrain.jpeg", alt: "3D-printed terrain blocks capturing route elevation", captionKey: "galleryCap3" },
  { src: "/gallery/keychains.jpeg", alt: "Route keychains in several colors", captionKey: "galleryCap4" },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 sm:py-32 px-6 bg-cream" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-16 reveal">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-pine mb-4">
            {t("galleryLabel")}
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-bark mb-5">
            {t("galleryTitle")}
          </h2>
          <p className="text-lg text-bark-light/70 leading-relaxed">
            {t("galleryDesc")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {items.map((item, i) => (
            <figure
              key={item.src}
              className={`reveal reveal-delay-${Math.min(i + 1, 3)} group ${
                i % 2 === 1 ? "lg:mt-10" : ""
              }`}
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-sand border border-sand/60">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-4 flex items-start gap-2 text-sm text-bark-light/70 leading-relaxed">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-pine flex-shrink-0" aria-hidden="true" />
                {t(item.captionKey)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
