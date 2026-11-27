import { CTABand } from "@/components/CTABand";
import { FloatingArrows } from "@/components/Illustrations";
import { PageHero } from "@/components/PageHero";
import { PhoneFrame, ProjectList, ShowcaseScroller } from "@/components/Portfolio";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section, SectionHeading } from "@/components/ui/Section";
import { allScreens, categories, projects, prototypes } from "@/content/portfolio";
import { PrototypeEmbed } from "@/components/PrototypeEmbed";
import { site } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio — Mobile App Design & Development Showcase",
  description:
    "Explore mobile app interfaces from the Anovate System showcase: healthcare, logistics, food delivery, dating, music, fitness, travel and marketplace apps.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${site.name} Portfolio`,
    url: absoluteUrl("/portfolio"),
    hasPart: projects.map((p) => ({ "@type": "CreativeWork", name: p.name, genre: p.category, description: p.summary, url: absoluteUrl(`/portfolio#${p.slug}`) })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        eyebrow="Portfolio"
        title="Apps we design"
        highlight="for real people and real businesses."
        lede="A showcase of mobile app interfaces across healthcare, logistics, food delivery, social, music, fitness and travel. Scroll through the screens, then explore each project."
        crumbs={[{ name: "Portfolio", path: "/portfolio" }]}
        actions={
          <>
            <ButtonLink href="#projects" size="lg">Explore Projects</ButtonLink>
            <ButtonLink href={`#${prototypes[0].slug}`} variant="secondary" size="lg">Try the Live Prototype</ButtonLink>
          </>
        }
        aside={
          <div className="relative mx-auto flex h-[26rem] w-full max-w-[28rem] items-center justify-center" aria-hidden>
            <PhoneFrame screen={projects[0].screens[1]} className="animate-float absolute left-[8%] top-6 w-40 -rotate-6 opacity-90 sm:w-44" />
            <PhoneFrame screen={projects[2].screens[0]} className="animate-float-alt relative z-10 w-48 sm:w-52" priority />
            <PhoneFrame screen={projects[1].screens[1]} className="animate-float absolute right-[8%] top-10 w-40 rotate-6 opacity-90 [animation-delay:1.2s] sm:w-44" />
          </div>
        }
      />

      {/* Interactive prototypes */}
      {prototypes.map((proto) => (
        <section key={proto.slug} id={proto.slug} aria-labelledby={`${proto.slug}-title`} className="relative isolate scroll-mt-24 overflow-hidden bg-forest-900 py-20 text-white sm:py-24">
          <FloatingArrows count={4} />
          <div className="container-x">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <SectionHeading dark id={`${proto.slug}-title`} eyebrow="Interactive prototype" title={proto.name} lede={proto.summary} />
              <span data-reveal className="inline-flex w-fit items-center gap-2 rounded-full border border-mint-400/30 bg-mint-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-mint-300">
                <span className="animate-pulse-ring size-2 rounded-full bg-mint-400" /> Live Figma prototype
              </span>
            </div>
            <div data-reveal className="mt-12"><PrototypeEmbed proto={proto} /></div>
          </div>
        </section>
      ))}

      {/* Full showcase strip */}
      <section aria-labelledby="showcase-title" className="relative isolate overflow-hidden bg-forest-950 py-20 text-white sm:py-24">
        <FloatingArrows count={5} />
        <div className="container-x">
          <SectionHeading
            dark
            id="showcase-title"
            eyebrow="Showcase"
            title="Every screen, in one scroll"
            lede="Scroll, swipe or drag to browse. Select any screen to jump to its project."
          />
        </div>
        <div className="mt-12"><ShowcaseScroller screens={allScreens} /></div>
      </section>

      {/* Projects */}
      <Section tone="mist" id="projects" labelledBy="projects-title">
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Explore the projects"
          lede={`${projects.length} app projects. Filter by sector, and scroll each project's screens.`}
        />
        <div className="mt-10"><ProjectList projects={projects} categories={categories} /></div>
      </Section>

      <CTABand
        title="Have an app idea of your own?"
        body="Tell us what you want to build. We'll help you shape the product, design the experience and take it to launch."
        primary={{ label: site.cta.project, href: "/contact?interest=mobile-app" }}
        secondary={{ label: "Mobile App Development", href: "/services/mobile-app-development" }}
      />
    </>
  );
}
