import Link from "next/link";
import Image from "next/image";
import SocialIcon from "../components/SocialIcon";
import { profile } from "../data/profile";

export default function AboutPage() {
  return (
    <div className="portfolio-shell about-shell">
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
          <p className="eyebrow">ABOUT ME</p>
          <h1>Hi,<br />I&apos;m <span>{profile.displayName}.</span></h1>
        </div>
        <div className="social-row">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-button"><SocialIcon type="github" /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-button"><SocialIcon type="linkedin" /></a>
        </div>
      </aside>
      <main className="right-column">
        <nav className="top-nav" aria-label="Primary navigation">
          <div className="nav-tabs">
            <Link href="/">Work</Link>
            <span className="nav-active">About</span>
            <Link href="/#contact">Contact</Link>
          </div>
        </nav>
        <section className="about-content">
          <div className="about-title"><h2>About Me</h2></div>
          <div className="about-copy">
            <p>
              I&apos;m <mark className="mint">Venkata Virat Vallabhaneni</mark>, a Computer Science undergraduate
              at <mark className="blue">GITAM, Hyderabad</mark>. I&apos;m on track to complete my B.Tech in 2028
              and currently hold a CGPA of 8.87/10 after my fourth semester.
            </p>
            <p>
              I learn most effectively by building. My current work includes React, Node.js, Express and MongoDB,
              while I continue exploring <mark className="orange">artificial intelligence</mark>,{" "}
              <mark className="coral">machine learning</mark> and generative AI.
            </p>
            <p>
              Outside specific technologies, I enjoy understanding how products work, solving practical problems
              and improving consistently through small steps. I&apos;m also interested in international education,
              affordable master&apos;s opportunities in Germany and Europe, and experiencing new cultures through travel.
            </p>
          </div>
          <div className="interest-row">
            {["Full-stack development", "Software engineering", "AI & ML", "Problem solving", "Open to learning"].map((item) => (
              <span key={item} className="interest-pill">{item}</span>
            ))}
          </div>
          <div className="about-gallery">
            <div><b>BUILD</b><span>Practical projects</span></div>
            <div><b>LEARN</b><span>One step at a time</span></div>
            <div><b>EXPLORE</b><span>Technology & culture</span></div>
          </div>
          <p className="about-contact">
            Want to connect? Reach out on{" "}
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="highlight-link blue">LinkedIn</a>
            {" "}or view my work on{" "}
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="highlight-link coral">GitHub</a>.
          </p>
        </section>
      </main>
    </div>
  );
}
