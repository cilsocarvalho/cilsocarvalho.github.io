import { Link } from "react-router-dom";
import Section from "@/components/Section";
import CaseStudy from "@/components/CaseStudy";
import StatusBadge from "@/components/StatusBadge";
import { caseStudies, FEATURED_COUNT } from "@/data/case-studies";

const Projects = () => (
  <Section
    id="projects"
    title="Case studies"
    subtitle="Systems from my professional work, with company and internal names removed. Each one opens with the architecture, then the problem, what I built and the decisions behind it."
  >
    <ol className="divide-y divide-border border-y border-border">
      {caseStudies.slice(0, FEATURED_COUNT).map((study) => (
        <li key={study.slug} className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10">
          <Link
            to={`?project=${study.slug}`}
            className="sheet group block overflow-hidden rounded-md p-2 lg:col-span-7"
            aria-label={`Open the ${study.title} case study`}
          >
            <img
              src={`/architecture/${study.slug}.svg?v=2026-12`}
              alt={`Architecture diagram: ${study.title}`}
              width="1280"
              height="820"
              loading="lazy"
              className="w-full rounded-sm border border-border bg-white transition-opacity group-hover:opacity-90"
            />
          </Link>
          <div className="flex flex-col lg:col-span-5">
            <StatusBadge status={study.status} />
            <h3 className="mt-4 text-2xl font-semibold leading-snug">{study.title}</h3>
            <p className="mt-3 leading-relaxed text-foreground/85">{study.summary}</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">{study.result}</p>
            <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-2" aria-label="Technologies">
              {study.tags.map((tag) => (
                <li key={tag} className="rounded border border-border px-2 py-0.5 text-[13px] text-muted-foreground">{tag}</li>
              ))}
            </ul>
            <div className="mt-6"><CaseStudy slug={study.slug} /></div>
          </div>
        </li>
      ))}
    </ol>
    <h3 className="mt-16 text-2xl font-semibold">More systems</h3>
    <ul className="mt-6 grid gap-x-10 gap-y-10 md:grid-cols-2">
      {caseStudies.slice(FEATURED_COUNT).map((study) => (
        <li key={study.slug} className="flex flex-col border-t border-border pt-6">
          <StatusBadge status={study.status} />
          <h4 className="mt-3 text-xl font-semibold leading-snug">{study.title}</h4>
          <p className="mt-2 leading-relaxed text-foreground/85">{study.summary}</p>
          <p className="mb-5 mt-3 text-sm text-muted-foreground">{study.tags.join(", ")}</p>
          <div className="mt-auto"><CaseStudy slug={study.slug} /></div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;
