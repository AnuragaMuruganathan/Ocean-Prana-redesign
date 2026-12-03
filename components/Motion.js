"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Motion() {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const heroItems = document.querySelectorAll("[data-hero-copy] > *");
    gsap.fromTo(
      heroItems,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out", clearProps: "transform" },
    );

    gsap.utils.toArray("[data-reveal]").forEach((element) => {
      ScrollTrigger.create({
        trigger: element,
        start: "top 94%",
        once: true,
        onEnter: () => {
          gsap.fromTo(
            element,
            { y: 18, opacity: 0.01 },
            { y: 0, opacity: 1, duration: 0.55, ease: "power2.out", clearProps: "transform,opacity" },
          );
        },
      });
    });

    document.fonts.ready.then(() => ScrollTrigger.refresh());
  });

  return null;
}
