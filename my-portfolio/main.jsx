import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";
import { Motion } from "./Motion";
import Flow from "./Flow";
import { projects, services, steps } from "./content";
import { Experience, Portrait } from "./Experience";
const github = "https://github.com/Nandu-ai2",
  linkedin = "https://www.linkedin.com/in/krss-manikanta-060853297/",
  email = "kesireddynandu09@gmail.com";
const nav = ["Work", "Experience", "Services", "Process", "About"];
function Arrow({ angle = 0 }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ rotate: angle + "deg" }}
    >
      <path
        d="M3 12h17m-8-8 8 8-8 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}
function Header() {
  const [open, toggle] = useState(false),
    [active, select] = useState("");
  useEffect(() => {
    function update() {
      select(
        nav
          .filter(
            (n) =>
              document.getElementById(n.toLowerCase()).getBoundingClientRect()
                .top < 180,
          )
          .pop() || "",
      );
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          document.querySelector(".menu").focus();
        }
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#top" onClick={() => toggle(false)}>
          <img src={import.meta.env.BASE_URL + "mark.svg"} alt="" />
          Manikanta Kesireddy
        </a>
        <button
          className="menu"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => toggle(!open)}
        >
          {open ? "Close ×" : "Menu ☰"}
        </button>
        <nav
          id="links"
          className={open ? "open" : ""}
          onClick={() => toggle(false)}
        >
          {nav.map((n) => (
            <a
              key={n}
              aria-current={active === n ? "location" : undefined}
              className={active === n ? "active" : ""}
              href={"#" + n.toLowerCase()}
            >
              {n}
            </a>
          ))}
          <a href="#contact" className="outline">
            Let’s talk <Arrow angle={-45} />
          </a>
        </nav>
      </div>
    </header>
  );
}
function Clock() {
  const [now, set] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => set(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span>
      Hyderabad, IN &nbsp; / &nbsp;{" "}
      {now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
      })}{" "}
      IST
    </span>
  );
}
function Hero() {
  return (
    <div className="wrap">
      <div className="hero">
        <div className="copy">
          <div className="mono available">
            <i />
            Available for remote projects
          </div>
          <h1>
            {["I build intelligent", "software for", "complex work."].map(
              (s, i) => (
                <span key={s}>
                  <b style={{ animationDelay: i * 90 + "ms" }}>{s}</b>
                </span>
              ),
            )}
          </h1>
          <p>
            I’m Manikanta, a Python, AI & full-stack developer. I build
            automation tools, data systems and web apps that simplify everyday
            work.
          </p>
          <div className="actions">
            <a className="btn" href="#work">
              Explore my work <Arrow angle={90} />
            </a>
            <a className="link" href="#contact">
              Discuss your project <Arrow angle={-45} />
            </a>
          </div>
        </div>
        <Flow />
      </div>
      <div className="meta mono">
        <Clock />
        <a href="#work">
          <Arrow angle={90} /> Scroll to explore
        </a>
        <span>Intelligent Systems Studio</span>
      </div>
    </div>
  );
}
function ProjectLinks({ p }) {
  return (
    <div className="project-links">
      <a
        className="launch"
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open {p.title} <Arrow angle={-45} />
      </a>
      <a
        className="source"
        href={github + "/" + p.repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={p.title + " GitHub source"}
      >
        GitHub source <Arrow angle={-45} />
      </a>
    </div>
  );
}
function Stack({ p }) {
  return (
    <div className="stack">
      {p.stack.split(" · ").map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
function Study({ index, close }) {
  const p = projects[index],
    ref = useRef(),
    [zoom, setZoom] = useState(false);
  const image = import.meta.env.BASE_URL + (index + 1) + ".webp";
  useEffect(() => {
    const d = ref.current,
      prev = document.activeElement;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
      prev?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      style={{ "--project": p.color }}
      aria-labelledby="study"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="study">
        <div className="tools mono">
          <span>0{index + 1} / Case study</span>
          <button onClick={close}>Close ×</button>
        </div>
        <div className="case-header">
          <div className="mono">{p.category}</div>
          <h2 id="study">{p.title}</h2>
          <p>{p.intro}</p>
          <ProjectLinks p={p} />
          <small>{p.access} Render may take a moment to start.</small>
        </div>
        <div className="zoom-tools">
          <button onClick={() => setZoom(!zoom)} aria-pressed={zoom}>
            {zoom ? "− Fit to screen" : "+ Zoom in"}
          </button>
          <a href={image} target="_blank" rel="noreferrer">
            Full image ↗
          </a>
        </div>
        <div
          className={"capture" + (zoom ? " zoom" : "")}
          tabIndex="0"
          role="region"
          aria-label="Project screenshot"
        >
          <img
            src={image}
            width="1440"
            height="940"
            alt={p.title + " dashboard with sample data"}
          />
        </div>
        <div className="workflow">
          {p.flow.map(([label, detail], i) => (
            <div key={label}>
              <span className="mono">0{i + 1}</span>
              <h3>{label}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
        <Stack p={p} />
        {[
          "The challenge",
          "What I built",
          "What the demo shows",
          "Scope & limitations",
        ].map((h, i) => (
          <div className="case-line" key={h}>
            <h3>{h}</h3>
            <p>{[p.problem, p.build, p.result, p.limit][i]}</p>
          </div>
        ))}
        <ProjectLinks p={p} />
      </div>
    </dialog>
  );
}
function Work() {
  const [index, set] = useState(null);
  return (
    <section id="work" className="paper">
      <div className="wrap">
        <div className="heading">
          <h2>
            Selected work<em>.</em>
          </h2>
          <span className="mono">04 personal projects</span>
        </div>
        {projects.map((p, i) => (
          <article key={p.repo} style={{ "--project": p.color }}>
            <div className="project-row">
              <div className="summary">
                <div className="mono">
                  0{i + 1} &nbsp; / &nbsp; {p.category}
                </div>
                <h3>{p.title}</h3>
                <p>{p.intro}</p>
                <Stack p={p} />
                <ProjectLinks p={p} />
                <small>{p.access}</small>
                <button className="link" onClick={() => set(i)}>
                  View case study <Arrow />
                </button>
              </div>
              <button
                className="preview"
                aria-label={"Explore " + p.title}
                onClick={() => set(i)}
              >
                <span className="window">
                  <span className="windowbar mono">
                    <span aria-hidden="true">● ● ●</span>
                    {p.title} / Preview
                  </span>
                  <img
                    loading="lazy"
                    width="1440"
                    height="940"
                    src={import.meta.env.BASE_URL + (i + 1) + ".webp"}
                    alt={p.title + " dashboard with sample data"}
                  />
                </span>
              </button>
            </div>
          </article>
        ))}
        {index !== null && <Study index={index} close={() => set(null)} />}
      </div>
    </section>
  );
}
function Services({ choose }) {
  return (
    <section id="services" className="wrap split">
      <h2>
        Services<em>.</em>
      </h2>
      <div>
        {services.map(([name, body], i) => (
          <details key={name} open={i === 0}>
            <summary>
              <span className="mono">0{i + 1}</span>
              {name}
            </summary>
            <p>{body}</p>
            <a href="#contact" onClick={() => choose(name)} className="link">
              Discuss your project <Arrow angle={-45} />
            </a>
          </details>
        ))}
      </div>
    </section>
  );
}
function Copy({ value, label }) {
  const [msg, setMsg] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMsg("Copied");
    } catch {
      setMsg("Select and copy the text below.");
    }
  }
  return (
    <div>
      <button className="copy-btn" type="button" onClick={copy}>
        {label}
      </button>
      <span className="feedback" role="status">
        {msg}
      </span>
      {msg.startsWith("Select") && (
        <textarea
          aria-label={label}
          readOnly
          value={value}
          onFocus={(e) => e.target.select()}
        />
      )}
    </div>
  );
}
function Contact({ service, choose }) {
  const [draft, set] = useState(null),
    out = useRef();
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = "Project enquiry — " + data.get("Project type");
    const body =
      "Hi Manikanta,\n\n" +
      data.get("Description").trim() +
      "\n\n" +
      ["Name", "Email", "Project type", "Budget"]
        .map((k) => k + " — " + (data.get(k).trim() || "Flexible"))
        .join("\n");
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: email,
      su: subject,
      body,
    });
    set({
      body,
      subject,
      gmail: "https://mail.google.com/mail/?" + params.toString(),
      mailto:
        "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body),
    });
  }
  useEffect(() => {
    if (draft) out.current.focus();
  }, [draft]);
  useEffect(() => {
    set(null);
  }, [service]);
  return (
    <section className="wrap split" id="contact">
      <div>
        <div className="mono available">
          <i />
          Available worldwide
        </div>
        <h2>
          Discuss your
          <br />
          <em>project.</em>
        </h2>
        <p>
          Tell me what you want to build and who will use it. You can also reach
          me directly.
        </p>
        <a className="link" href={"mailto:" + email}>
          {email}
          <Arrow angle={-45} />
        </a>
        <Copy label="Copy email address" value={email} />
      </div>
      <form onSubmit={submit} onChange={() => set(null)}>
        <label>
          Your name
          <input
            required
            pattern=".*\S.*"
            maxLength={70}
            name="Name"
            autoComplete="name"
            placeholder="Full name"
          />
        </label>
        <label>
          Email address
          <input
            required
            type="email"
            maxLength={120}
            name="Email"
            autoComplete="email"
            placeholder="you@company.com"
          />
        </label>
        <label>
          Project type
          <select
            required
            name="Project type"
            value={service}
            onChange={(e) => choose(e.target.value)}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map(([s]) => (
              <option key={s}>{s}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label>
          Budget (optional)
          <input
            name="Budget"
            maxLength={60}
            placeholder="Amount and currency or flexible"
          />
        </label>
        <label className="wide">
          Project description
          <textarea
            required
            name="Description"
            rows={5}
            maxLength={800}
            placeholder="What problem should the software solve?"
            onInput={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Please describe your project.",
              )
            }
          />
        </label>
        <div className="wide">
          <button className="btn">
            Review enquiry <Arrow />
          </button>
          <p>
            Choose Gmail or your email app after reviewing. You’ll send the
            message there.
          </p>
        </div>
        {draft && (
          <div ref={out} tabIndex={-1} className="wide draft">
            <h3>Review your message</h3>
            <p>To {email}</p>
            <strong>{draft.subject}</strong>
            <textarea
              aria-label="Message preview"
              readOnly
              rows={8}
              value={draft.body}
              onFocus={(e) => e.target.select()}
            />
            <div className="project-links">
              <a
                className="btn"
                href={draft.gmail}
                target="_blank"
                rel="noreferrer"
              >
                Open Gmail <Arrow angle={-45} />
              </a>
              <a className="outline" href={draft.mailto}>
                Open email app <Arrow angle={-45} />
              </a>
            </div>
            <Copy key={draft.body} value={draft.body} label="Copy message" />
            <p>
              Nothing has been sent yet. Edit the fields above to change your
              draft.
            </p>
          </div>
        )}
      </form>
    </section>
  );
}
function App() {
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return;
    let active = true;
    document.fonts.ready.then(() => {
      if (active && location.hash === "#" + id)
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    });
    return () => {
      active = false;
    };
  }, []);
  const [service, choose] = useState("");
  return (
    <div id="top">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Motion />
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Services choose={choose} />
        <section id="process" className="paper">
          <div className="wrap">
            <h2>
              How I work<em>.</em>
            </h2>
            <ol>
              {steps.map(([title, body], i) => (
                <li key={title}>
                  <div className="mono">0{i + 1}</div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="about" className="wrap split about-with-portrait">
          <div className="about-profile">
            <h2>About me<em>.</em></h2>
            <Portrait />
          </div>
          <div className="about-copy">
            <h3>
              I’m Manikanta Kesireddy, an independent developer based in
              Hyderabad, India.
            </h3>
            <p>
              I like to start with the messy part of a workflow. That might be a
              spreadsheet someone updates by hand or a prediction nobody can
              explain. I work with Python, Django, FastAPI, React and PostgreSQL
              to build tools around those details.
            </p>
            <p>
              I graduated from Malla Reddy University in 2026 with a B.Tech in
              Data Science and a CGPA of 8.39.
            </p>
            <div className="actions">
              <a className="link" href={github}>
                GitHub <Arrow angle={-45} />
              </a>
              <a className="link" href={linkedin}>
                LinkedIn <Arrow angle={-45} />
              </a>
            </div>
          </div>
        </section>
        <Contact service={service} choose={choose} />
      </main>
      <footer className="wrap meta mono">
        © {new Date().getFullYear()} Manikanta Kesireddy
        <a href="#top">
          Back to top <Arrow angle={-90} />
        </a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
