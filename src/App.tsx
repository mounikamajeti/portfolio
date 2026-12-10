
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Moon, Sun,
  Menu, X, Code2, GraduationCap, BriefcaseBusiness, Trophy,
  Sparkles, ExternalLink, Download, Send, MapPin
} from "lucide-react";
import {
  achievements, education, experience, profile, projects, skills
} from "./data";

type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
};

const navItems = ["About", "Skills", "Journey", "Projects", "Contact"];

function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [githubState, setGithubState] = useState("idle");
  const [formStatus, setFormStatus] = useState("");
  const [formBusy, setFormBusy] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const username = import.meta.env.VITE_GITHUB_USERNAME || profile.githubUsername;
    if (!username) return;

    let active = true;
    setGithubState("loading");

    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`)
      .then((response) => {
        if (!response.ok) throw new Error("GitHub request failed");
        return response.json() as Promise<GithubRepo[]>;
      })
      .then((data) => {
        if (active) {
          setRepos(data);
          setGithubState("success");
        }
      })
      .catch(() => {
        if (active) setGithubState("error");
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredProjects = useMemo(
    () => filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter),
    [filter],
  );

  // Formspree contact form submission
  async function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("");
    setFormBusy(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mdezayen", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        let errorMessage = "Message could not be sent. Please try again.";

        try {
          const result = await response.json();

          if (result?.errors?.length) {
            errorMessage = result.errors
              .map((item: { message?: string }) => item.message)
              .filter(Boolean)
              .join(" ");
          }
        } catch {
          // Keep the default error message if the response is not JSON.
        }

        throw new Error(errorMessage);
      }

      setFormStatus("Thanks! Your message has been sent successfully.");
      form.reset();
    } catch (error) {
      setFormStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setFormBusy(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Mounika home">
          <span className="brand-mark">M.</span>
          <span>MOUNIKA<span className="brand-dot">.</span></span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle color theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a className="header-cta" href="#contact">
            Let's talk <ArrowUpRight size={16} />
          </a>

          <button
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="eyebrow">
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="hero-kicker">HELLO, I'M</p>
            <h1>{profile.name}<span className="gradient-text">.</span></h1>
            <h2>{profile.role}</h2>
            <p className="hero-description">{profile.tagline}</p>

            <div className="hero-buttons">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="button button-secondary" href="/resume.pdf" download>
                <Download size={17} /> Download résumé
              </a>
            </div>

            <div className="hero-socials">
              {profile.githubUrl && (
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={18} /> GitHub
                </a>
              )}

              {profile.linkedinUrl && (
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                  <Linkedin size={18} /> LinkedIn
                </a>
              )}

              {profile.email && (
                <a
                  href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Mail size={18} /> Email
                </a>
              )}

              <span><MapPin size={16} /> {profile.location}</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.88, rotate: 4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div className="profile-card">
              <div className="card-topline">
                <span>PORTFOLIO / 2026</span>
                <Sparkles size={17} />
              </div>

              <div className="avatar-symbol">
                <Code2 size={76} strokeWidth={1.2} />
              </div>

              <div className="profile-card-name">
                {profile.name}<span> / DEVELOPER</span>
              </div>

              <div className="profile-card-bottom">
                <span>CREATIVE MINDSET</span>
                <span>BUILDING THE FUTURE ↗</span>
              </div>
            </div>

            <div className="floating-chip chip-code">
              <Code2 size={16} /> Code with purpose
            </div>

            <div className="floating-chip chip-ai">
              <Sparkles size={16} /> Curious about AI
            </div>
          </motion.div>

          <a className="scroll-cue" href="#about">
            <ArrowDown size={16} /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section-wrap content-section" id="about">
          <SectionHeading
            number="01"
            title="About Me"
            subtitle="A curious mind, a passion for technology and a commitment to continuous learning."
          />

          <div className="about-grid">
            <div className="about-lead">
              <p className="large-copy">
                Passionate about turning{" "}
                <span className="gradient-text">ideas into real-world solutions</span>{" "}
                through technology.
              </p>
            </div>

            <div className="about-body">
              <p>
                I am Mounika, a Computer Science and Engineering undergraduate
                at SRM University-AP. I have a strong interest in software
                development, Artificial Intelligence and Data Analytics.
              </p>

              <p>
                I enjoy exploring new technologies, solving programming
                problems and building practical applications. Through
                academic projects, internships and hackathons, I am
                continuously developing my technical knowledge and
                problem-solving abilities.
              </p>

              <p>
                My goal is to grow as a software professional by learning
                continuously, collaborating with others and creating
                technology-driven solutions that make a meaningful difference.
              </p>

              <div className="about-stats">
                <div>
                  <strong>2024–28</strong>
                  <span>Academic journey</span>
                </div>

                <div>
                  <strong>3</strong>
                  <span>Core interest areas</span>
                </div>

                <div>
                  <strong>∞</strong>
                  <span>Learning mindset</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <SectionHeading
            number="02"
            title="Technical Skills"
            subtitle="Technologies and tools I use, practice and continue to improve."
          />

          <div className="skills-grid">
            {["Programming", "Data & Analytics", "Web Development", "Tools"].map(
              (group, index) => {
                const groupSkills = skills.filter(
                  (skill) => skill.group === group ||
                    (group === "Data & Analytics" && skill.group === "Data")
                );

                return (
                  <motion.div
                    className="skill-card"
                    key={group}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <div className="skill-top">
                      <span>{group}</span>
                      <small>{groupSkills.length} skills</small>
                    </div>

                    <div className="tag-list">
                      {groupSkills.map((skill) => (
                        <span key={skill.name}>{skill.name}</span>
                      ))}
                    </div>
                  </motion.div>
                );
              }
            )}
          </div>

          <p className="small-note">
            I continuously strengthen my technical skills through hands-on
            projects, practice and learning.
          </p>
        </section>

        <section className="section-wrap content-section" id="journey">
          <SectionHeading
            number="03"
            title="My journey"
            subtitle="Education, experience and milestones along the way."
          />

          <div className="journey-grid">
            <div className="journey-column">
              <h3><GraduationCap size={20} /> EDUCATION</h3>

              {education.map((item) => (
                <TimelineItem key={item.title} {...item} />
              ))}
            </div>

            <div className="journey-column">
              <h3><BriefcaseBusiness size={20} /> EXPERIENCE</h3>

              {experience.map((item) => (
                <TimelineItem
                  key={`${item.title}-${item.organization}`}
                  {...item}
                />
              ))}
            </div>
          </div>

          <div className="achievements-panel">
            <h3><Trophy size={20} /> ACHIEVEMENTS & HIGHLIGHTS</h3>

            <div className="achievement-list">
              {achievements.map((item) => (
                <div key={item}>
                  <span className="achievement-star">✳</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <SectionHeading
            number="04"
            title="Featured projects"
            subtitle="A selection of things I have built or explored."
          />

          <div className="filter-row">
            {["All", "GenAI", "Web", "Analytics"].map((item) => (
              <button
                key={item}
                className={filter === item ? "filter-button active" : "filter-button"}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.title}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="project-visual">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div className="project-icon"><Code2 size={34} /></div>
                  <span className="project-type">{project.category}</span>
                </div>

                <div className="project-content">
                  <div className="project-title-row">
                    <h3>{project.title}</h3>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} GitHub`}
                      >
                        <ExternalLink size={17} />
                      </a>
                    )}
                  </div>

                  <p>{project.description}</p>

                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="github-panel">
            <div>
              <div className="eyebrow">OPEN SOURCE ACTIVITY</div>
              <h3><Github size={22} /> GitHub repositories</h3>
              <p>Recent public repositories from my GitHub profile.</p>
            </div>

            {!profile.githubUsername && !import.meta.env.VITE_GITHUB_USERNAME ? (
              <p className="github-message">
                Add your GitHub username in <code>src/data.ts</code> or your <code>.env</code> file to load repositories.
              </p>
            ) : githubState === "loading" ? (
              <p className="github-message">Loading repositories…</p>
            ) : githubState === "error" ? (
              <p className="github-message">
                Could not load repositories. Check the username or try again later.
              </p>
            ) : (
              <div className="repo-grid">
                {repos.map((repo) => (
                  <a
                    className="repo-card"
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    key={repo.id}
                  >
                    <strong>{repo.name}</strong>
                    <span>{repo.description || "No description provided."}</span>
                    <small>{repo.language || "Code"} · ★ {repo.stargazers_count}</small>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="section-wrap content-section contact-section" id="contact">
          <SectionHeading
            number="05"
            title="Let's connect"
            subtitle="Have an opportunity, idea or just want to say hello? Send me a message."
          />

          <div className="contact-grid">
            <div className="contact-copy">
              <p className="large-copy">
                Let's make something <span className="gradient-text">meaningful.</span>
              </p>

              <p>
                I am open to conversations about internships, collaborations,
                projects and learning opportunities.
              </p>

              {profile.email && (
                <a
                  className="contact-link"
                  href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Mail size={18} /> {profile.email} <ArrowUpRight size={16} />
                </a>
              )}

              {profile.linkedinUrl && (
                <a
                  className="contact-link"
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={18} /> Connect on LinkedIn <ArrowUpRight size={16} />
                </a>
              )}
            </div>

            <form className="contact-form" onSubmit={handleContact}>
              <div className="form-row">
                <label>
                  Your name
                  <input name="name" placeholder="Your name" required />
                </label>

                <label>
                  Email address
                  <input name="email" type="email" placeholder="you@example.com" required />
                </label>
              </div>

              <label>
                Subject
                <input name="subject" placeholder="What would you like to discuss?" />
              </label>

              <label>
                Message
                <textarea name="message" rows={5} placeholder="Write your message here…" required />
              </label>

              <button className="button button-primary" type="submit" disabled={formBusy}>
                {formBusy ? "Sending…" : "Send message"} <Send size={16} />
              </button>

              {formStatus && <p className="form-status" role="status">{formStatus}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home">
          <span className="brand-mark">M.</span>
          <span>MOUNIKA<span className="brand-dot">.</span></span>
        </a>

        <span>Designed & built with curiosity. © {new Date().getFullYear()} Mounika.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{number} /</span>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

function TimelineItem({
  period,
  title,
  organization,
  detail,
}: {
  period: string;
  title: string;
  organization: string;
  detail: string;
}) {
  return (
    <article className="timeline-item">
      <span className="timeline-period">{period}</span>
      <h4>{title}</h4>
      <strong>{organization}</strong>
      <p>{detail}</p>
    </article>
  );
}

export default App;
