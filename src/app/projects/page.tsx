import type { Metadata } from "next";
import { media, site } from "@/lib/site";
import { CtaBanner, PageHero, ProjectsSection, SectionTitle, StatsBand } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Projects",
  description: `Solar energy projects and case studies delivered by ${site.legalName}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero title="Projects" crumb="Projects" image={media.heroProjects} />
      <section className="section section--flush-bottom">
        <div className="container">
          <SectionTitle eyebrow="Case Studies" title="Solar Energy Projects" accent="Built for the Future" center>
            Explore our solar installations and success stories across residential, commercial, healthcare and
            utility-scale sectors.
          </SectionTitle>
        </div>
      </section>
      <ProjectsSection showTitle={false} />
      <StatsBand />
      <CtaBanner />
    </>
  );
}
