import { useLayoutEffect, useRef, useState } from "react";
import wallCharacter from "@/assets/character-wall.png";
import canvaLogo from "@/assets/skill-logos/canva.png";
import adobeExpressLogo from "@/assets/skill-logos/adobe-express.png";
import cssLogo from "@/assets/skill-logos/css3.png";
import { Code2, Lightbulb, PenTool, Sparkles } from "lucide-react";

import { skillGroups, type SkillGroup } from "@/content/profile";

import { SectionIntro, Tag } from "./primitives";

const icons: Record<SkillGroup["icon"], typeof PenTool> = {
  pen: PenTool,
  code: Code2,
  bulb: Lightbulb,
};

const providedToolLogos: Record<string, string> = {
  canva: canvaLogo,
  adobeexpress: adobeExpressLogo,
  css3: cssLogo,
};

function FallingTools({ tools }: { tools: NonNullable<SkillGroup["tools"]> }) {
  return (
    <div className="skill-tool-rain mt-6 flex min-h-[124px] flex-wrap content-center justify-center gap-2.5" aria-label="Tools and technologies">
      {tools.map((tool, index) => (
        <span
          key={tool.name}
          className="skill-tool-chip"
          style={{ "--tool-delay": index * 70 + "ms" } as React.CSSProperties}
        >
          <img
            src={providedToolLogos[tool.slug] ?? "https://cdn.simpleicons.org/" + tool.slug + "/" + tool.color}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <span>{tool.name}</span>
        </span>
      ))}
    </div>
  );
}

export function Skills() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const cardRefs = useRef(new Map<string, HTMLButtonElement>());
  const previousRects = useRef<Map<string, DOMRect> | null>(null);

  useLayoutEffect(() => {
    const before = previousRects.current;
    if (!before) return;
    previousRects.current = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    cardRefs.current.forEach((element, id) => {
      const previous = before.get(id);
      if (!previous) return;
      element.getAnimations().forEach((animation) => animation.cancel());
      const next = element.getBoundingClientRect();
      const dx = previous.left - next.left;
      const dy = previous.top - next.top;
      const sx = previous.width / next.width;
      const sy = previous.height / next.height;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < .01 && Math.abs(sy - 1) < .01) return;
      element.animate(
        [
          { transform: "translate(" + dx + "px, " + dy + "px) scale(" + sx + ", " + sy + ")" },
          { transform: "translate(0, 0) scale(1, 1)" },
        ],
        { duration: 680, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    });
  }, [expanded]);

  const toggleCard = (title: string) => {
    previousRects.current = new Map(
      Array.from(cardRefs.current, ([id, element]) => [id, element.getBoundingClientRect()] as const),
    );
    setExpanded((current) => current === title ? null : title);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-28 bg-sand py-14 md:scroll-mt-20 md:py-20"
    >
      <div className="container-page">
        <SectionIntro
          number="01"
          label="My skills"
          artwork={<img src={wallCharacter} alt="" className="character-float h-40 w-auto max-w-full object-contain md:h-48" />}
          headingId="skills-title"
          title="Design, code, and creative problem-solving."
          description="From responsive interfaces to the logic behind them: a toolkit I’m actively learning, building with and practising connecting visual craft, technical thinking and careful execution."
        />

        <ul className="mt-6 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon];
            const isExpanded = expanded === group.title;
            return (
              <li
                key={group.title}
                ref={(element) => {
                  if (element) {
                    const button = element.querySelector("button");
                    if (button) cardRefs.current.set(group.title, button);
                  } else {
                    cardRefs.current.delete(group.title);
                  }
                }}
                className={"skills-card reveal min-w-0 " + (isExpanded ? "md:col-span-2" : "")}
                style={{ "--reveal-delay": i * 90 + "ms" } as React.CSSProperties}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleCard(group.title)}
                  className={"group flex h-full min-h-[300px] w-full flex-col rounded-2xl border bg-surface p-6 text-left transition-[background-color,border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-[var(--shadow-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:p-7 " + (isExpanded ? "min-h-[390px] border-primary/40 bg-card md:min-h-[420px]" : "")}
                >
                  <div className="flex w-full items-start justify-between">
                    <Icon aria-hidden className="size-5 text-primary" strokeWidth={1.6} />
                    <span className={"grid size-8 place-items-center rounded-full border text-muted-foreground transition-transform duration-300 " + (isExpanded ? "rotate-45 border-primary text-primary" : "")}>
                      <Sparkles aria-hidden className="size-4" />
                    </span>
                  </div>
                  <h3 className="mt-6 text-[21px] tracking-tight text-foreground md:mt-8">{group.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{group.description}</p>
                  {isExpanded && group.tools && <FallingTools key={group.title} tools={group.tools} />}
                  <div aria-label={group.title + " skills"} className="mt-auto flex w-full flex-wrap gap-2 pt-7">
                    {group.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                  </div>
                  <span className="mt-4 self-end label-mono text-primary">{isExpanded ? "Click to close" : "Explore tools"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
