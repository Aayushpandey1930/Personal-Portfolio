import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

const assets = import.meta.glob("/src/assets/sooch-emergency/slide-*.png", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const slides = Object.entries(assets).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([, url]) => url);
const titles = ["1975 Emergency", "It didn’t begin overnight", "Emergency declared", "When rights became harder to defend", "News under censorship", "Political opposition under pressure", "The vote that changed the government", "What did India change afterwards?", "Sooch branding"];

export function SoochGallery() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const move = (delta: number) => setIndex((i) => (i + delta + slides.length) % slides.length);
  if (!slides.length) return null;
  const controls = (
    <div className="mt-4 flex items-center justify-between gap-3">
      <button type="button" onClick={() => move(-1)} aria-label="Previous slide" className="grid size-10 place-items-center rounded-full border hover:bg-surface"><ChevronLeft /></button>
      <span aria-live="polite" className="label-mono text-muted-foreground">{index + 1} / {slides.length}</span>
      <button type="button" onClick={() => move(1)} aria-label="Next slide" className="grid size-10 place-items-center rounded-full border hover:bg-surface"><ChevronRight /></button>
    </div>
  );
  return (
    <section className="mt-8 rounded-2xl border bg-card p-4 md:p-6" aria-labelledby="sooch-gallery-title">
      <p className="label-mono text-primary">Featured creations</p>
      <h2 id="sooch-gallery-title" className="display-sans mt-2 text-xl md:text-2xl text-foreground">Some of My Visual Creations</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Explore my editorial designs and visual storytelling.</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <button type="button" onClick={() => setExpanded(true)} className="group relative aspect-[4/5] overflow-hidden rounded-xl border text-left">
          <img src={slides[0]} alt="Sooch Unpacked — 1975 Emergency carousel cover" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/75 px-3 py-2 text-xs text-white"><span>View 9 slides</span><Expand aria-hidden className="size-4" /></span>
        </button>
        {[2, 3, 4].map((slot) => <div key={slot} className="flex aspect-[4/5] items-center justify-center rounded-xl border border-dashed bg-surface"><span className="label-mono text-muted-foreground">Coming soon</span></div>)}
      </div>
      {expanded && <div role="dialog" aria-modal="true" aria-label="Enlarged carousel" onKeyDown={(e) => { if (e.key === "Escape") setExpanded(false); if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
        <div className="max-h-full w-full max-w-[520px] rounded-2xl bg-card p-4">
          <button autoFocus type="button" onClick={() => setExpanded(false)} className="mb-2 block ml-auto rounded px-3 py-1 text-foreground">Close ×</button>
          <img src={slides[index]} alt={titles[index] ?? `Slide ${index + 1}`} className="mx-auto max-h-[70vh] w-full object-contain" />
          {controls}
        </div>
      </div>}
    </section>
  );
}
