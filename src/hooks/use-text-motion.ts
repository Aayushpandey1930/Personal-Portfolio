import { useEffect } from "react";

/** Provide a scroll reveal for browsers without CSS view timelines. */
export function useTextMotion(deps: unknown[] = []) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        CSS.supports("animation-timeline", "view()") || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("main :is(h1,h2,h3,p):not(.label-mono)"))
      .filter((el) => !el.closest("#introduction"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-text-visible", "");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    elements.forEach((el) => {
      el.setAttribute("data-text-motion", "");
      if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-text-visible", "");
      else observer.observe(el);
    });
    root.classList.add("text-motion-ready");
    return () => {
      observer.disconnect();
      root.classList.remove("text-motion-ready");
      elements.forEach((el) => {
        el.removeAttribute("data-text-motion");
        el.removeAttribute("data-text-visible");
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
