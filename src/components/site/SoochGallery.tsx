import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

const assets = import.meta.glob("/src/assets/{sooch-emergency,sooch-nehru}/slide-*.png", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const ordered = Object.entries(assets).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
const collections = [
  { id: "sooch-emergency", title: "Sooch Unpacked — The 1975 Emergency" },
  { id: "sooch-nehru", title: "SOCH Unpacked series" },
  { id: "slot-3", title: null },
  { id: "slot-4", title: null },
];
const slidesFor = (id: string) => ordered.filter(([path]) => path.includes("/" + id + "/")).map(([, url]) => url);

export function SoochGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [activeId, setActiveId] = useState("sooch-emergency");
  const [index, setIndex] = useState(0);
  const slides = slidesFor(activeId);
  const title = collections.find((item) => item.id === activeId)?.title ?? "Sooch gallery";
  const move = (delta: number) => setIndex((i) => (i + delta + slides.length) % slides.length);
  return (
    <section className="mt-8 rounded-2xl border bg-card p-4 md:p-6" aria-labelledby="sooch-gallery-title">
      <p className="label-mono text-primary">Featured creations</p>
      <h2 id="sooch-gallery-title" className="display-sans mt-2 text-xl text-foreground md:text-2xl">Some of My Visual Creations</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Explore my editorial designs and visual storytelling.</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {collections.map((item) => {
          const images = slidesFor(item.id);
          return (
            <article key={item.id} className="min-w-0">
              {item.title && images.length ? (
                <button type="button" onClick={() => { setActiveId(item.id); setIndex(0); dialog.current?.showModal(); }} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-xl border text-left" aria-label={"View " + item.title}>
                  <img src={images[0]} alt={item.title + " cover"} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/75 px-3 py-2 text-xs text-white"><span>View {images.length} slides</span><Expand aria-hidden className="size-4" /></span>
                </button>
              ) : (
                <div className="flex aspect-[4/5] items-center justify-center rounded-xl border border-dashed bg-surface"><span className="label-mono text-muted-foreground">Coming soon</span></div>
              )}
              {item.title && <h3 className="mt-3 text-base text-foreground">{item.title}</h3>}
            </article>
          );
        })}
      </div>
      <dialog ref={dialog} aria-label={title} onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
      }} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="fixed inset-0 m-auto max-h-[95vh] w-[min(92vw,760px)] max-w-none overflow-auto rounded-2xl bg-card p-4 text-foreground backdrop:bg-black/80">
        <div className="flex items-center justify-between gap-3 pb-3">
          <h3 className="display-sans text-xl">{title}</h3>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close gallery" className="grid size-10 place-items-center rounded-full border"><X className="size-5" /></button>
        </div>
        {slides[index] && <img src={slides[index]} alt={title + " slide " + (index + 1)} className="mx-auto max-h-[70vh] w-full object-contain" />}
        <div className="mt-4 flex items-center justify-between">
          <button type="button" onClick={() => move(-1)} aria-label="Previous slide" className="grid size-10 place-items-center rounded-full border"><ChevronLeft /></button>
          <span aria-live="polite" className="label-mono text-muted-foreground">{index + 1} / {slides.length}</span>
          <button type="button" onClick={() => move(1)} aria-label="Next slide" className="grid size-10 place-items-center rounded-full border"><ChevronRight /></button>
        </div>
      </dialog>
    </section>
  );
}
