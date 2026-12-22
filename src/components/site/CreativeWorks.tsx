import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { creativeWorks } from "@/content/creative-works";

const assets = import.meta.glob("/src/assets/{paytm-merchandise,sooch-nehru,gdgoc-carousel}/slide-*.png", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const galleries = Object.entries(assets).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));

export function CreativeWorks() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const slidesFor = (id: string) => galleries.filter(([path]) => path.includes("/" + id + "/")).map(([, url]) => url);
  const slides = activeId ? slidesFor(activeId) : [];
  const activeWork = creativeWorks.find((work) => work.id === activeId);
  const move = (delta: number) => {
    if (slides.length) setIndex((i) => (i + delta + slides.length) % slides.length);
  };
  const open = (id: string) => {
    setActiveId(id);
    setIndex(0);
    dialog.current?.showModal();
  };
  return (
    <section id="visual-creations" className="container-page py-14 md:py-20" aria-labelledby="visual-creations-title">
      <div className="rounded-2xl border bg-card p-4 md:p-6">
        <p className="label-mono text-primary">Featured creations</p>
        <h2 id="visual-creations-title" className="display-sans mt-2 text-xl text-foreground md:text-2xl">Some of My Visual Creations</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {creativeWorks.map((work) => {
            const images = slidesFor(work.id);
            return (
              <article key={work.id} className="min-w-0">
                {work.title && images.length ? (
                  <button type="button" onClick={() => open(work.id)} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-xl border bg-surface" aria-label={"View " + work.title + " gallery"}>
                    <img src={images[0]} alt={work.title + " cover"} className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/75 px-3 py-2 text-xs text-white"><span>View {images.length} images</span><Expand aria-hidden className="size-4" /></span>
                  </button>
                ) : (
                  <div className="flex aspect-[4/5] items-center justify-center rounded-xl border border-dashed bg-surface"><span className="label-mono text-muted-foreground">Coming soon</span></div>
                )}
                {work.title && <h3 className="mt-3 text-base text-foreground">{work.title}</h3>}
              </article>
            );
          })}
        </div>
      </div>
      <dialog ref={dialog} aria-label={(activeWork?.title ?? "Creative work") + " gallery"} onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
      }} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="fixed inset-0 m-auto max-h-[95vh] w-[min(92vw,760px)] max-w-none overflow-auto rounded-2xl bg-card p-4 text-foreground backdrop:bg-black/80">
        <div className="flex items-center justify-between gap-3 pb-3">
          <h3 className="display-sans text-xl">{activeWork?.title}</h3>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close gallery" className="grid size-10 place-items-center rounded-full border"><X className="size-5" /></button>
        </div>
        {slides[index] && <img src={slides[index]} alt={(activeWork?.title ?? "Creative work") + " image " + (index + 1)} className="mx-auto max-h-[70vh] w-full object-contain" />}
        <div className="mt-4 flex items-center justify-between">
          <button type="button" onClick={() => move(-1)} aria-label="Previous image" className="grid size-10 place-items-center rounded-full border"><ChevronLeft /></button>
          <span aria-live="polite" className="label-mono text-muted-foreground">{index + 1} / {slides.length}</span>
          <button type="button" onClick={() => move(1)} aria-label="Next image" className="grid size-10 place-items-center rounded-full border"><ChevronRight /></button>
        </div>
      </dialog>
    </section>
  );
}
