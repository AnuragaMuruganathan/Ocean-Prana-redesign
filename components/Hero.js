"use client";

import { useEffect, useState } from "react";

const slides = [
  { name: "hero-underwater", width: 2200, height: 1467 },
  { name: "freediver-dolphin", width: 2200, height: 1466 },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return undefined;
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        {slides.map((slide, index) => (
          <div className={`hero-slide ${active === index ? "is-active" : ""}`} key={slide.name}>
            <picture>
              <source media="(max-width: 1000px)" srcSet={`/images/${slide.name}-2200.webp`} />
              <img
                src={`/images/${slide.name}-2200.webp`}
                srcSet={[960, 1600, 2200].map((width) => `/images/${slide.name}-${width}.webp ${width}w`).join(", ")}
                sizes="100vw"
                width={slide.width}
                height={slide.height}
                alt=""
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding={index === 0 ? "sync" : "async"}
              />
            </picture>
          </div>
        ))}
      </div>
      <div className="hero-scrim" />
      <div className="hero-content page-shell">
        <div className="hero-copy" data-hero-copy>
          <h1 id="hero-title">Freediving in<br />Amed, Bali</h1>
          <p>AIDA-certified training with expert instructors in Jemeluk Bay.</p>
          <div className="button-row">
            <a className="button button-accent" href="#freediving">Explore freediving</a>
            <a className="button button-ghost" href="#about">Meet Yoram</a>
          </div>
        </div>
      </div>
    </section>
  );
}
