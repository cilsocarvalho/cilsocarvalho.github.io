import Section from "@/components/Section";
import { education, timeline } from "@/data/portfolio";

const Timeline = () => (
  <Section
    id="experience"
    title="Experience"
    subtitle="From enterprise infrastructure to AWS cloud engineering, over more than 10 years in IT."
  >
    <ol className="max-w-4xl divide-y divide-border border-y border-border">
      {timeline.map((item) => (
        <li key={`${item.role}-${item.company}`} className="grid gap-2 py-8 sm:grid-cols-[11rem_1fr] sm:gap-8">
          <p className="text-[15px] tabular-nums text-muted-foreground">{item.period}</p>
          <div>
            <h3 className="text-xl font-semibold">{item.role}</h3>
            <p className="mt-0.5 font-medium text-primary">{item.company}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-foreground/85 marker:text-muted-foreground">
              {item.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
    <h3 className="mt-12 text-xl font-semibold">Education</h3>
    <ul className="mt-4 max-w-4xl space-y-2">
      {education.map((item) => (
        <li key={item.name} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-8">
          <span className="text-[15px] tabular-nums text-muted-foreground">{item.year}</span>
          <span>{item.name}, <span className="text-muted-foreground">{item.school}</span></span>
        </li>
      ))}
    </ul>
  </Section>
);

export default Timeline;
