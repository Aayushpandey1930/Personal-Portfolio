import { useTextMotion } from "@/hooks/use-text-motion";
import { Resume } from "@/components/site/Resume";
import processCharacter from "@/assets/character-process.png";
import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/site/Contact";
import { Creative } from "@/components/site/Creative";
import { CreativeWorks } from "@/components/site/CreativeWorks";
import { Hero } from "@/components/site/Hero";
import { Learnings } from "@/components/site/Learnings";
import { Projects } from "@/components/site/Projects";
import { SiteHeader } from "@/components/site/SiteHeader";
import { BackToTop, SiteFooter } from "@/components/site/SiteFooter";
import { Skills } from "@/components/site/Skills";
import { useReveal } from "@/hooks/use-reveal";

const title = "Aayush Pandey — Developer, designer & problem solver";
const description =
  "Hi, I’m Aayush Pandey — a CSE student at PSIT Kanpur connecting thoughtful design, engineering, and problem-solving to create useful digital experiences.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  useTextMotion();
  return (
    <>
      <SiteHeader home />
      <main id="main">
        <Hero />
        <Skills />
        <Projects />
        <Learnings />
        <section className="container-page py-14" aria-labelledby="process-title">
          <div className="grid items-center gap-8 rounded-3xl border bg-card p-6 md:grid-cols-[1fr_220px] md:p-10">
            <div>
              <p className="label-mono text-primary">Behind the build</p>
              <h2 id="process-title" className="display-sans mt-4 text-4xl text-foreground">My development process.</h2>
              <p className="mt-4 max-w-xl text-muted-foreground">I start by understanding the problem, map the user experience, and plan reusable components before building and refining the interface.</p>
            </div>
            <img src={processCharacter} alt="" className="character-float mx-auto max-h-64 w-auto" />
          </div>
        </section>
        <Creative />
        <CreativeWorks />
        <Resume />
        <Contact />
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}
