import { useRef, useState } from "react";
import { Download, Eye, FileText, Move, Minus, Plus } from "lucide-react";
import resumePdf from "@/assets/Aayush-Pandey-Resume.pdf";
import preview from "@/assets/resume-preview.png";

export function Resume() {
  const sheet = useRef<HTMLImageElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(1);
  const adjustZoom = (amount: number) => setZoom((z) => Math.min(3, Math.max(0.75, Math.round((z + amount) * 100) / 100)));
  return (
    <section id="resume" aria-labelledby="resume-title" className="container-page scroll-mt-28 py-14 md:py-20">
      <div className="reveal resume-card grid items-center gap-7 rounded-3xl border bg-card p-6 md:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
        <button type="button" onClick={() => dialog.current?.showModal()} className="resume-stage relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl bg-[#c7cfe5] p-10 lg:min-h-[340px]" onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          if (sheet.current) sheet.current.style.transform = `rotateX(${-y * 22}deg) rotateY(${x * 26}deg) scale(1.04)`;
        }} onPointerLeave={() => { if (sheet.current) sheet.current.style.transform = ""; }}>
          <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-border-strong bg-card px-3 py-1.5 font-mono text-[10px] text-foreground"><FileText className="size-3 text-primary" />  Resume preview</span>
          <img ref={sheet} src={preview} alt="Preview of Aayush Pandey’s resume" className="resume-sheet max-h-[250px] w-auto rounded-sm shadow-2xl" />
          <span className="absolute bottom-4 left-4 rounded bg-card/90 px-2 py-1 font-mono text-[9px] text-muted-foreground">CLICK TO Open preview</span>
          <span className="absolute bottom-4 right-4 flex items-center gap-1 font-mono text-[9px] text-primary"><Move className="size-3" /> Move to tilt</span>
        </button>
        <div className="py-2">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground"><span className="rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-primary">RESUME</span><span>1 PAGE · PDF</span></div>
          <h2 id="resume-title" className="display-sans mt-4 text-3xl font-semibold text-foreground md:text-4xl">Aayush Pandey · Resume</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Computer Science Engineering student working across product design, UI/UX, web development and visual communication. My resume brings together my development projects, creative leadership and editorial research.</p>
          <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
            {["Product Design", "UI/UX", "Web Development", "Visual Communication"].map((tag) => <span key={tag} className="rounded-full border border-border-strong bg-surface px-3 py-1.5">{tag}</span>)}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={resumePdf} download="Aayush-Pandey-Resume.pdf" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"><Download className="size-4" /> Download PDF</a>
            <button type="button" onClick={() => dialog.current?.showModal()} className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"><Eye className="size-4 text-primary" /> Open preview</button>
          </div>
        </div>
      </div>
      <dialog ref={dialog} className="resume-dialog rounded-2xl border bg-card p-4 text-foreground">
        <div className="mb-3 flex items-center justify-between gap-4"><span className="label-mono">Aayush Pandey · Resume</span><button type="button" onClick={() => dialog.current?.close()} className="rounded-full border px-3 py-1">Close ×</button></div>
                <div className="mb-3 flex items-center justify-center gap-3">
          <button type="button" aria-label="Zoom out" onClick={() => adjustZoom(-0.25)} className="grid size-9 place-items-center rounded-full border"><Minus className="size-4" /></button>
          <span aria-live="polite" className="label-mono text-muted-foreground">{Math.round(zoom * 100)}%</span>
          <button type="button" aria-label="Zoom in" onClick={() => adjustZoom(0.25)} className="grid size-9 place-items-center rounded-full border"><Plus className="size-4" /></button>
          <button type="button" onClick={() => setZoom(1)} className="text-sm text-primary underline">Reset</button>
        </div>
        <div className="max-h-[70vh] w-[min(80vw,580px)] overflow-auto rounded-lg bg-surface">
          <img src={preview} alt="Aayush Pandey resume, full page" className="block h-auto max-w-none" style={{ width: `${zoom * 100}%` }} />
        </div>
        <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-primary underline">Open original PDF</a>
      </dialog>
    </section>
  );
}
