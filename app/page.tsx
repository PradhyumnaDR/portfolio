import ExperienceSection from "./ExperienceSection";
import ProjectsSection from "./ProjectsSection";
import EducationSection from "./EducationSection";
import TrackedLink from "./TrackedLink";
import { withBasePath } from "./asset-path";

const proofPoints = [
  "KTH + Politecnico di Torino",
  "5+ years of industry experience",
  "Energy systems · LCA · Project management",
];

const skillGroups = [
  {
    title: "Energy & sustainability",
    items: ["Life-cycle assessment", "Techno-economic analysis", "Energy systems", "Hydrogen & Power-to-X", "Renewable fuels / SAF / e-fuels", "Industrial decarbonisation"],
  },
  {
    title: "Modelling & data",
    items: ["OpenLCA", "ecoinvent", "OSeMOSYS", "IDAICE", "HOMER Pro", "Python", "MATLAB", "Power BI", "Advanced Excel"],
  },
  {
    title: "Delivery & collaboration",
    items: ["Project management", "Stakeholder engagement", "Market research", "Data analysis", "Technical communication", "Training", "Structured problem solving"],
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />

        <header className="site-header">
          <a
            className="brand"
            href="#top"
            aria-label="Pradhyumna Danda Ravindra Kumar — home"
          >
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span className="brand-name">Pradhyumna Danda Ravindra Kumar</span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div className="hero-layout" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Hello, I&apos;m Pradhyumna</p>
            <h1 id="hero-title">
              Curious about how things work. Motivated to make them better.
            </h1>
            <div className="hero-intro">
              <p>
                An engineer who enjoys learning, working with people, and
                finding practical ways to contribute to a greener, more
                sustainable energy future.
              </p>
            </div>
          </div>

          <figure className="hero-portrait">
            <img
              src={withBasePath("/images/pradhyumna-profile.jpg")}
              alt="Pradhyumna smiling outdoors"
            />
          </figure>

          <div className="hero-followthrough">
            <div className="hero-actions">
            <a className="button button-primary" href="#experience">
              Explore my work
            </a>
            <TrackedLink
              className="button button-secondary"
              href={withBasePath("/documents/pradhyumna-generic-cv.pdf")}
              target="_blank"
              rel="noreferrer"
              eventName="cv_click"
              eventParameters={{ placement: "hero" }}
            >
              Generic CV
            </TrackedLink>
            </div>

            <div className="proof-strip" aria-label="Profile highlights">
              {proofPoints.map((point, index) => (
                <div className="proof-item" key={point}>
                  <span className={`proof-icon proof-icon-${index + 1}`} aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about" aria-labelledby="about-title">
        <div className="about-glimpse">
          <div className="about-story">
            <p className="section-kicker">01 · About me</p>
            <h2 id="about-title">
              A boy from Mysore, Karnataka, whose curiosity carried him from
              machines to sustainable energy.
            </h2>
            <div className="about-copy">
              <p>
                I began as a mechanical engineer and spent five years at Toyota,
                working closely with people, technical problems, and training.
                Wanting to understand how engineering could contribute to a
                cleaner future later brought me to Sweden and Italy to study
                Sustainable Energy Systems.
              </p>
            </div>
          </div>

          <figure className="about-photo">
            <img
              src={withBasePath("/images/pradhyumna-mountain.jpeg")}
              alt="Pradhyumna sitting cross-legged on a mountain rock"
            />
            <figcaption>A serious attempt at finding balance.</figcaption>
          </figure>
        </div>

        <details className="about-more">
          <summary>
            <span className="read-more-label">Read more</span>
            <span className="show-less-label">Show less</span>
            <span className="about-more-arrow" aria-hidden="true">↘</span>
          </summary>

          <div className="about-expanded">
            <div className="noun-heading">
              <h3>Pradhyumna <span>(noun)</span></h3>
              <p>
                A curious and grounded engineer who enjoys learning, connecting
                with people, and turning complex problems into practical change.
              </p>
            </div>

            <div className="personality-grid">
              <article className="personality-card">
                <span>01</span>
                <h4>Curiosity</h4>
                <p>
                  I enjoy understanding how things work—whether it is a machine,
                  an energy system, or an unfamiliar idea. I appreciate theory,
                  but I am happiest when it leads to something useful.
                </p>
              </article>

              <article className="personality-card">
                <span>02</span>
                <h4>Connections</h4>
                <p>
                  I value relationships and community. I enjoy listening to
                  different viewpoints and working in supportive teams where
                  people help one another learn and grow.
                </p>
              </article>

              <article className="personality-card">
                <span>03</span>
                <h4>How I work</h4>
                <p>
                  I prefer an organised and analytical approach, especially
                  when a problem feels complex. I also care about communicating
                  clearly so the work becomes useful to others.
                </p>
              </article>

              <article className="personality-card">
                <span>04</span>
                <h4>Change</h4>
                <p>
                  I am drawn to change that has a practical purpose. My journey
                  from automotive service to sustainable energy reflects my
                  willingness to enter new environments, learn, and adapt.
                </p>
              </article>

              <article className="personality-card">
                <span>05</span>
                <h4>Optimism</h4>
                <p>
                  Setbacks affect me, but I usually find a way to reset and move
                  forward. I bring energy to group settings and step forward
                  when a situation needs it.
                </p>
              </article>

              <article className="personality-card">
                <span>06</span>
                <h4>Beyond engineering</h4>
                <p>
                  Away from work, I enjoy cooking, photography, hiking, anime,
                  and learning the kalimba. They help me create, observe,
                  explore, and recharge.
                </p>
              </article>
            </div>
          </div>
        </details>
      </section>

      <ExperienceSection />

      <ProjectsSection />

      <section className="section skills-section" id="skills" aria-labelledby="skills-title">
        <div className="section-heading">
          <p className="section-kicker">04 · Capabilities</p>
          <h2 id="skills-title">A toolkit for analysing and delivering change.</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <EducationSection />

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <p className="section-kicker">06 · Contact</p>
        <h2 id="contact-title">Let’s work on a practical energy transition.</h2>
        <p>
          I am interested in roles and research opportunities across sustainable
          energy systems, LCA, energy analysis, hydrogen, renewable and
          sustainable fuels—including e-fuels—and project delivery.
        </p>
        <div className="contact-grid">
          <div className="contact-details" aria-label="Contact details">
            <TrackedLink
              href="mailto:pradhyumna.ravikumar@gmail.com"
              eventName="contact_click"
              eventParameters={{ contact_method: "email" }}
            >
              <span>Email</span>
              <strong>pradhyumna.ravikumar@gmail.com</strong>
            </TrackedLink>
            <TrackedLink
              href="https://www.linkedin.com/in/pradhyumna-dr/"
              target="_blank"
              rel="noreferrer"
              eventName="contact_click"
              eventParameters={{ contact_method: "linkedin" }}
            >
              <span>LinkedIn</span>
              <strong>linkedin.com/in/pradhyumna-dr</strong>
            </TrackedLink>
            <TrackedLink
              href="tel:+46767474435"
              eventName="contact_click"
              eventParameters={{ contact_method: "phone" }}
            >
              <span>Phone</span>
              <strong>+46 76 747 44 35</strong>
            </TrackedLink>
            <TrackedLink
              href={withBasePath("/documents/pradhyumna-generic-cv.pdf")}
              target="_blank"
              rel="noreferrer"
              eventName="cv_click"
              eventParameters={{ placement: "contact" }}
            >
              <span>Generic CV</span>
              <strong>View or download PDF</strong>
            </TrackedLink>
          </div>

          <div className="contact-availability">
            <span>Location & availability</span>
            <p>Based in Sweden · Open to opportunities across Europe</p>
            <div className="contact-actions">
              <TrackedLink
                className="button button-primary"
                href="https://calendly.com/pradhyumna-ravikumar/20min"
                target="_blank"
                rel="noreferrer"
                eventName="calendly_click"
              >
                Got 20 minutes? Let’s talk energy.
              </TrackedLink>
              <a className="button button-secondary" href="#top">Back to top</a>
            </div>
          </div>
        </div>
        <footer>
          <span>Pradhyumna Danda Ravindra Kumar</span>
          <span>Engineer · Sustainable energy systems</span>
        </footer>
      </section>
    </main>
  );
}
