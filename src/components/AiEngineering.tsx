import { Link } from "react-router-dom";
import Section from "@/components/Section";
import { aiProjects, nextCertifications } from "@/data/portfolio";
import { caseStudies } from "@/data/case-studies";

const delivered = ["occurrences-ai", "aiops"].map((slug) => caseStudies.find((c) => c.slug === slug)!);

const AiEngineering = () => (
  <Section
    id="ai"
    title="AI engineering"
    subtitle="I bring production cloud experience to AI systems: access control, grounding, cost and monitoring around the model. My next step is building agents."
  >
    <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
      <div>
        <h3 className="text-xl font-semibold">Delivered at work</h3>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {delivered.map((study) => (
            <li key={study.slug} className="py-5">
              <Link to={`?project=${study.slug}`} className="font-semibold text-primary hover:underline">{study.title}</Link>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{study.result}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-xl font-semibold">Building now</h3>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {aiProjects.map((project) => (
            <li key={project.name} className="py-5">
              <p className="font-semibold">{project.name}</p>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{project.summary}</p>
              <p className="mt-2 text-sm text-muted-foreground">{project.tags.join(", ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <p className="mt-8 leading-relaxed">
      <span className="font-semibold">Certifications I am studying for:</span>{" "}
      <span className="text-muted-foreground">{nextCertifications.join(", ")}.</span>
    </p>
  </Section>
);

export default AiEngineering;
