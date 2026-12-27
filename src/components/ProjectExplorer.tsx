import { useEffect, useRef, useState } from "react";
import { caseStudies, projectGroups, type CaseStudyData } from "@/data/case-studies";
import steps from "@/data/diagram-steps.json";
import { asset, diagram } from "@/lib/asset";

const WIDTH = 1280;
const HEIGHT = 820;
const order = projectGroups.flatMap((group) => group.slugs);
const bySlug = (slug: string) => caseStudies.find((study) => study.slug === slug) as CaseStudyData;
const markers = steps as unknown as Record<string, [number, number][]>;

/** Translate (in % of the sheet) that centers a point without showing past its edges. */
const offset = (point: number, size: number, scale: number) =>
  Math.min(0, Math.max(100 - 100 * scale, 50 - (point / size) * 100 * scale));

const fromUrl = () => {
  const slug = new URLSearchParams(window.location.search).get("project");
  return slug && order.includes(slug) ? slug : null;
};

const ProjectExplorer = () => {
  const [slug, setSlug] = useState(order[0]);
  const [step, setStep] = useState<number | null>(null);
  const [scale, setScale] = useState(2);
  const panel = useRef<HTMLElement>(null);
  const rail = useRef<HTMLElement>(null);

  const study = bySlug(slug);
  const points = markers[slug];
  const next = bySlug(order[(order.indexOf(slug) + 1) % order.length]);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 700px)");
    const update = () => setScale(phone.matches ? 3 : 2);
    update();
    phone.addEventListener("change", update);
    const linked = fromUrl();
    if (linked) {
      setSlug(linked);
      panel.current?.scrollIntoView();
    }
    return () => phone.removeEventListener("change", update);
  }, []);

  // On phones the rail scrolls sideways: keep the chosen project in view.
  useEffect(() => {
    const box = rail.current;
    const item = box?.querySelector<HTMLElement>("[aria-current]");
    if (box && item && box.scrollWidth > box.clientWidth) box.scrollTo({ left: item.offsetLeft - 20 });
  }, [slug]);

  const open = (target: string, scroll = false) => {
    setSlug(target);
    setStep(null);
    try {
      window.history.replaceState(null, "", `?project=${target}`);
    } catch {
      // Sandboxed previews refuse this; the page works without it.
    }
    if (scroll) panel.current?.scrollIntoView();
  };

  const point = step === null ? null : points[step];
  const zoom = point ? scale : 1;
  const transform = point
    ? `translate(${offset(point[0], WIDTH, zoom)}%, ${offset(point[1], HEIGHT, zoom)}%) scale(${zoom})`
    : "none";

  return (
    <div className="explorer">
      <nav className="rail" aria-label="Projects" ref={rail}>
        {projectGroups.map((group) => (
          <div key={group.title} className="rail-group">
            <h3>{group.title}</h3>
            <ul>
              {group.slugs.map((item) => (
                <li key={item}>
                  <a
                    href={asset(`case-studies/${item}/`)}
                    aria-current={item === slug ? "true" : undefined}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                      event.preventDefault();
                      open(item);
                    }}
                  >
                    {bySlug(item).title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <article className="project" ref={panel} aria-labelledby="project-title">
        <header>
          <h3 id="project-title">{study.title}</h3>
          <p className="project-summary">{study.summary}</p>
          <p className="project-meta"><strong>{study.status}</strong>{study.tags.join(", ")}</p>
        </header>

        <div className="sheet-frame">
          <div className="sheet-layer" style={{ transform }}>
            <img src={diagram(slug)} alt={`Architecture diagram: ${study.title}`} width={WIDTH} height={HEIGHT} />
            {point && (
              <span
                className="marker"
                aria-hidden="true"
                style={{ left: `${(point[0] / WIDTH) * 100}%`, top: `${(point[1] / HEIGHT) * 100}%` }}
              />
            )}
          </div>
        </div>

        <div className="tour-bar">
          <p>{step === null ? "Choose a step to zoom into that part of the diagram." : `Step ${step + 1} of ${study.flow.length}`}</p>
          <div>
            {step !== null && <button type="button" onClick={() => setStep(null)}>Whole diagram</button>}
            <button
              type="button"
              className="solid"
              onClick={() => setStep(step === null ? 0 : step + 1 < study.flow.length ? step + 1 : null)}
            >
              {step === null ? "Start the walkthrough" : step + 1 < study.flow.length ? "Next step" : "Finish"}
            </button>
          </div>
        </div>
        <ol className="tour" aria-label="How it works">
          {study.flow.map((text, index) => (
            <li key={text}>
              <button type="button" aria-pressed={step === index} onClick={() => setStep(step === index ? null : index)}>
                <span className="number">{index + 1}</span>
                <span>{text}</span>
              </button>
            </li>
          ))}
        </ol>

        <p className="result">{study.result}</p>
        <div className="story">
          <section>
            <h4>The problem</h4>
            <p>{study.problem}</p>
            <h4>What I built</h4>
            <p>{study.built}</p>
          </section>
          <section>
            <h4>Key decisions</h4>
            <ul>{study.decisions.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>

        <footer>
          <span>
            <a href={diagram(slug)} target="_blank" rel="noopener noreferrer">Open the diagram full size</a>
            <a href={asset(`case-studies/${slug}/`)}>Page for this project</a>
          </span>
          <button type="button" onClick={() => open(next.slug, true)}>Next project: {next.title}</button>
        </footer>
      </article>
    </div>
  );
};

export default ProjectExplorer;
