"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/components/I18n";

/** Horizontal slider on native scroll-snap: swipe on phones, arrows and dots everywhere. */
export function Slider({ label, children }: { label: string; children: ReactNode }) {
  const { t } = useI18n();
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const slides = Children.toArray(children);

  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = track.current;
    if (el) setAt(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="slider" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="slider__track" ref={track} onScroll={onScroll}>
        {slides.map((s, i) => (
          <div className="slider__slide" key={i} role="group" aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`} inert={i !== at}>
            {s}
          </div>
        ))}
      </div>
      <div className="slider__nav">
        <button type="button" className="icon-btn" aria-label={t("Previous project")} disabled={at === 0} onClick={() => go(at - 1)}>←</button>
        <div className="slider__dots">
          {slides.map((_, i) => (
            <button key={i} type="button" className={`slider__dot${i === at ? " is-active" : ""}`}
              aria-label={`${i + 1} / ${slides.length}`} aria-current={i === at} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" className="icon-btn" aria-label={t("Next project")} disabled={at === slides.length - 1} onClick={() => go(at + 1)}>→</button>
      </div>
    </div>
  );
}
