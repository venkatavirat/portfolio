import Link from "next/link";
import Image from "next/image";
import SocialIcon from "./components/SocialIcon";
import ProjectVisual from "./components/ProjectVisual";
import { profile, projects, skills } from "./data/profile";

function GitHubIcon() {
  return <SocialIcon type="github" />;
}

export default function Home() {
  return (
    <div className="portfolio-shell">
      <aside className="left-panel">
        <div className="profile-placeholder">
          <Image
            src="/images/Profile.jpeg"
            alt="Portrait of Virat Vallabhaneni"
            fill
            sizes="(max-width: 760px) 150px, (max-width: 1120px) 180px, 210px"
            style={{ borderRadius: "50%", objectFit: "cover", objectPosition: "center 8%" }}
            preload
          />
        </div>
        <div className="intro-copy">
          <p className="eyebrow">HELLO, I&apos;M</p>
          <h1>Hi,<br />I&apos;m <span>{profile.displayName}.</span></h1>
          <p>
            Computer Science student at <mark className="mint">GITAM Hyderabad</mark>, building practical
            full-stack projects and exploring <mark className="blue">AI &amp; ML</mark>.
          </p>
        </div>
        <div className="social-row">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-button"><GitHubIcon /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-button"><SocialIcon type="linkedin" /></a>
          <a href={`mailto:${profile.email}`} className="icon-button muted" aria-label="Email" style={{ cursor: "pointer" }}><SocialIcon type="email" /></a>
        </div>
      </aside>

      <main className="right-column">
        <nav className="top-nav" aria-label="Primary navigation">
          <div className="nav-tabs">
            <a href="#work" className="nav-active">Work</a>
            <Link href="/about">About</Link>
            <a href="#contact">Contact</a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>
          </div>
        </nav>

        <section id="work" className="work-section">
          <div className="section-heading">
            <p>SELECTED WORK</p>
            <h2>Projects &amp; experience</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name} style={{ "--accent": project.accent } as React.CSSProperties}>
                <div className="project-card-top">
                  <div>
                    <p>{project.type}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="status">{project.status}</span>
                </div>
                <ProjectVisual variant={project.variant} />
                <div className="project-info">
                  <p>{project.description}</p>
                  <ul>
                    {project.features.slice(0, 3).map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <div className="tech-row">
                    {("showAllTechnologies" in project && project.showAllTechnologies
                      ? project.technologies
                      : project.technologies.slice(0, 4)
                    ).map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  {"liveDemo" in project && project.liveDemo ? (
                    <div className="project-actions">
                      <a className="contact-button dark" href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                        Live Demo ↗
                      </a>
                      {project.github && (
                        <a className="contact-button" href={project.github} target="_blank" rel="noopener noreferrer">
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  ) : project.github ? (
                    <a className="github-link" href={project.github} target="_blank" rel="noopener noreferrer">
                      View on GitHub <span>↗</span>
                    </a>
                  ) : (
                    <span className="github-link disabled">Project details pending</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="skills-section">
          <div className="section-heading">
            <p>TOOLS &amp; TECHNOLOGIES</p>
            <h2>Skills I&apos;m building</h2>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="experience-section">
          <div className="section-heading">
            <p>JOURNEY</p>
            <h2>Experience &amp; education</h2>
          </div>
          <div className="timeline">
            <article>
              <time>May 2026 — Present</time>
              <div>
                <h3>Intern · Caarya Ventures</h3>
                <p>Contributing to university and student-oriented initiatives, including coordination across student and pod groups.</p>
              </div>
            </article>
            <article>
              <time>2024 — 2028</time>
              <div>
                <h3>B.Tech · GITAM, Hyderabad</h3>
                <p>Computer Science and Engineering · Current CGPA: {profile.education.cgpa} after fourth semester.</p>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <p>LET&apos;S CONNECT</p>
          <h2>Building, learning, and open to new conversations.</h2>
          <div>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="contact-button">LinkedIn ↗</a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="contact-button dark">GitHub ↗</a>
          </div>
          <small>Email: <a href={`mailto:${profile.email}`}>{profile.email}</a></small>
        </section>
      </main>
    </div>
  );
}
