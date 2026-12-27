import { useState } from "react";
import ProjectExplorer from "@/components/ProjectExplorer";
import { asset } from "@/lib/asset";
import {
  EMAIL, GITHUB_URL, LINKEDIN_URL, certifications, education, navItems, skillGroups, timeline, trainingBadges,
} from "@/data/portfolio";

const AVATAR = "https://avatars.githubusercontent.com/u/92828760?s=240&v=4";
const external = { target: "_blank", rel: "noopener noreferrer" };

const Index = () => {
  const [photo, setPhoto] = useState(true);
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <div className="field">
        <header className="top wrap">
          <a href="#home" className="brand">Cilso Carvalho</a>
          <nav aria-label="Sections">
            {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
        </header>
        <div id="home" className="hero wrap">
          <div>
            <h1>Cilso Carvalho</h1>
            <p className="role">Senior Cloud &amp; DevOps Engineer</p>
          </div>
          <div>
            {photo && <img src={AVATAR} alt="" width="72" height="72" onError={() => setPhoto(false)} />}
            <p>
              I design and run production AWS infrastructure: 12+ accounts, hybrid networking with BGP, containers on
              ECS and EKS, and infrastructure as code with Terraform. Based in São Paulo, working remotely <span className="nowrap">(UTC-3)</span>.
            </p>
            <p className="actions">
              <a className="button" href={asset("Cilso_Carvalho_CV_EN.pdf")} download>Download résumé</a>
              <a href={LINKEDIN_URL} {...external}>LinkedIn</a>
              <a href={GITHUB_URL} {...external}>GitHub</a>
            </p>
          </div>
        </div>
      </div>

      <main id="main">
        <section id="projects" className="projects" aria-labelledby="projects-title">
          <div className="wrap">
            <h2 id="projects-title">Projects</h2>
            <p className="lead">Ten systems from my professional work. Company and internal names are removed.</p>
            <ProjectExplorer />
          </div>
        </section>

        <section id="experience" className="wrap plain" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <ol className="jobs">
            {timeline.map((job) => (
              <li key={job.period}>
                <p className="when">{job.period}</p>
                <div>
                  <h3>{job.role}</h3>
                  <p className="where">{job.company}</p>
                </div>
                <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </li>
            ))}
            {education.map((item) => (
              <li key={item.name}>
                <p className="when">{item.year}</p>
                <div>
                  <h3>{item.name}</h3>
                  <p className="where">{item.school}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="tint" aria-labelledby="skills-title">
          <div className="wrap">
            <h2 id="skills-title">Skills</h2>
            <dl className="skills">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <dt>{group.title}</dt>
                  <dd>{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="certifications" className="wrap plain" aria-labelledby="certifications-title">
          <h2 id="certifications-title">Certifications</h2>
          <ul className="certs">
            {certifications.map((cert) => (
              <li key={cert.name} className={cert.tier}>
                <a href={cert.url} {...external}>{cert.name}</a>
                <span>{cert.issued}</span>
                <span>{cert.status}</span>
              </li>
            ))}
          </ul>
          <details>
            <summary>Training badges ({trainingBadges.length})</summary>
            <ul className="certs">
              {trainingBadges.map((badge) => (
                <li key={badge.url}>
                  <a href={badge.url} {...external}>{badge.name}</a>
                  <span>{badge.status}</span>
                  <span>{badge.issuer}</span>
                </li>
              ))}
            </ul>
          </details>
          <p className="note">
            Also: Oracle Cloud Infrastructure Foundations and Oracle Cloud Data Management Foundations (2023).{" "}
            <a href="https://www.credly.com/users/cilso-carvalho/badges/credly" {...external}>See all badges on Credly</a>
          </p>
        </section>
      </main>

      <footer id="contact" className="field contact">
        <div className="wrap">
          <h2>Let's talk</h2>
          <p>
            I'm open to senior Cloud, DevOps and Platform Engineering roles, remote from Brazil (UTC-3) with full overlap
            with US business hours. Email is the fastest way to reach me.
          </p>
          <p className="actions">
            <a className="button" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={LINKEDIN_URL} {...external}>LinkedIn</a>
            <a href={GITHUB_URL} {...external}>GitHub</a>
          </p>
        </div>
      </footer>
    </>
  );
};

export default Index;
