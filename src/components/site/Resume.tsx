import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, Minus, Plus } from "lucide-react";
import resumePdf from "@/assets/Aayush-Pandey-Resume.pdf";
import preview from "@/assets/resume-preview.png";

export function Resume() {
  const [zoom, setZoom] = useState(1);
  const windowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = windowRef.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;
      const direction = event.deltaY < 0 ? 1 : -1;
      setZoom((value) => Math.min(2.5, Math.max(0.8, value + direction * 0.1)));
      event.preventDefault();
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);
  const adjust = (amount: number) => setZoom((value) => Math.min(2.5, Math.max(0.8, value + amount)));
  return (
    <section id="resume" aria-labelledby="resume-title" className="container-page scroll-mt-28 py-14 md:py-20">
      <div className="reveal grid items-center gap-8 rounded-3xl border bg-card p-6 md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="label-mono text-primary">06 / Resume</p>
          <h2 id="resume-title" className="display-sans mt-4 text-4xl text-foreground md:text-6xl">My resume.</h2>
          <p className="mt-4 max-w-lg text-muted-foreground">Explore my education, design experience, projects and skills in one place.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-primary-foreground">Open PDF <ExternalLink className="size-4" /></a>
            <a href={resumePdf} download="Aayush-Pandey-Resume.pdf" className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-foreground">Download <Download className="size-4" /></a>
          </div>
        </div>
        <div className="min-w-0 rounded-2xl bg-surface p-4">
          <div ref={windowRef} className="resume-window overflow-auto rounded-lg">
            <img src={preview} alt="First page of Aayush Pandey’s resume" className="resume-preview resume-float mx-auto block h-auto max-w-none rounded-sm shadow-lg transition-[width] duration-200" style={{ width: `${zoom * 100}%` }} />
          </div>
          <div className="mt-3 flex items-center justify-center gap-3">
            <button type="button" aria-label="Zoom out" onClick={() => adjust(-0.15)} className="grid size-9 place-items-center rounded-full border"><Minus className="size-4" /></button>
            <span className="label-mono text-muted-foreground" aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button type="button" aria-label="Zoom in" onClick={() => adjust(0.15)} className="grid size-9 place-items-center rounded-full border"><Plus className="size-4" /></button>
            <button type="button" onClick={() => setZoom(1)} className="text-xs text-muted-foreground underline">Reset</button>
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">Hover to enlarge. Scroll over the preview to zoom.</p>
        </div>
      </div>
    </section>
  );
}
