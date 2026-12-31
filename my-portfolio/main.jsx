import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";
import { Motion } from "./Motion";
import Flow from "./Flow";
import { projects, services, steps } from "./content";
const github = "https://github.com/Nandu-ai2",
  linkedin = "https://www.linkedin.com/in/krss-manikanta-060853297/",
  email = "kesireddynandu09@gmail.com";
const nav = ["Work", "Services", "Process", "About"];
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
function Study({ index, close, origin }) {
  const p = projects[index],
    ref = useRef();
  useEffect(() => {
    let d = ref.current;
    d.showModal();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const img = d.querySelector("img"),
        dest = img.getBoundingClientRect();
      const start = origin.current;
      if (start && dest.width) {
        img.animate(
          [
            {
              transform:
                "translate(" +
                (start.left - dest.left) +
                "px," +
                (start.top - dest.top) +
                "px) scale(" +
                start.width / dest.width +
                ")",
              transformOrigin: "top left",
              opacity: 0.4,
            },
            { transform: "none", transformOrigin: "top left", opacity: 1 },
          ],
          { duration: 680, easing: "cubic-bezier(.2,.82,.24,1)" },
        );
      }
    }
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="study"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="study">
        <div className="tools mono">
          Personal project / 0{index + 1}
          <button onClick={close}>Close ×</button>
        </div>
        <h2 id="study">{p.title}</h2>
        <p>{p.stack}</p>
        <a
          href={import.meta.env.BASE_URL + (index + 1) + ".webp"}
          target="_blank"
          rel="noreferrer"
        >
          <img
            src={import.meta.env.BASE_URL + (index + 1) + ".webp"}
            width="1440"
            height="940"
            alt={p.title + " interface with sample data"}
          />
          <small>Open full screenshot ↗</small>
        </a>
        {[
          "The problem",
          "What I built",
          "What the demo shows",
          "Limitations",
        ].map((h, i) => (
          <div key={h}>
            <h3>{h}</h3>
            <p>{[p.problem, p.build, p.result, p.limit][i]}</p>
          </div>
        ))}
        <a
          className="btn"
          href={github + "/" + p.repo}
          target="_blank"
          rel="noreferrer"
        >
          View GitHub source <Arrow angle={-45} />
        </a>
      </div>
    </dialog>
  );
}
function Work() {
  const [index, set] = useState(null);
  const origin = useRef();
  function open(i, e) {
    origin.current = e.currentTarget
      .closest("article")
      .querySelector("img")
      .getBoundingClientRect();
    set(i);
  }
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
          <article key={p.title}>
            <div className="project-row">
              <div className="summary">
                <div className="mono">
                  0{i + 1} &nbsp; / &nbsp; {p.category}
                </div>
                <h3>{p.title}</h3>
                <p>{p.intro}</p>
                <button className="link" onClick={(e) => open(i, e)}>
                  View case study <Arrow angle={-45} />
                </button>
              </div>
              <button
                className="preview"
                aria-label={"Explore " + p.title}
                onClick={(e) => open(i, e)}
              >
                <span className="window">
                  <span className="windowbar mono">
                    <span aria-hidden="true">● ● ●</span> {p.title} / Demo
                  </span>
                  <img
                    loading="lazy"
                    width="1440"
                    height="940"
                    src={import.meta.env.BASE_URL + (i + 1) + ".webp"}
                    alt={p.title + " dashboard with demo data"}
                  />
                </span>
              </button>
            </div>
          </article>
        ))}
        {index !== null && (
          <Study origin={origin} index={index} close={() => set(null)} />
        )}
      </div>
    </section>
  );
}
function Services() {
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
            <a href="#contact" className="link">
              Discuss your project <Arrow angle={-45} />
            </a>
          </details>
        ))}
      </div>
    </section>
  );
}
function Contact() {
  const [draft, set] = useState("");
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const body =
      "Hi Manikanta,\n\n" +
      data.get("Description").trim() +
      "\n\n" +
      ["Name", "Email", "Project type", "Budget"]
        .map((k) => k + " — " + data.get(k).trim())
        .join("\n");
    set(body);
    location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent("Project enquiry — " + data.get("Project type")) +
      "&body=" +
      encodeURIComponent(body);
  }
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
        <a className="link" href={"mailto:" + email}>
          {email} <Arrow angle={-45} />
        </a>
      </div>
      <form onSubmit={submit} onChange={() => set("")}>
        <label>
          Name
          <input
            required
            pattern=".*\S.*"
            maxLength="70"
            name="Name"
            autoComplete="name"
          />
        </label>
        <label>
          Email
          <input
            required
            type="email"
            maxLength="120"
            name="Email"
            autoComplete="email"
          />
        </label>
        <label>
          Project type
          <select required name="Project type" defaultValue="">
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
          Budget
          <input
            name="Budget"
            placeholder="Amount & currency, or flexible"
            defaultValue="Flexible"
            maxLength="60"
          />
        </label>
        <label className="wide">
          Project description
          <textarea
            required
            name="Description"
            rows="4"
            maxLength="800"
            placeholder="What takes too much time today?"
            onInput={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Please describe your project.",
              )
            }
          />
        </label>
        <div className="wide">
          <button className="btn">
            Create email draft <Arrow angle={-45} />
          </button>
          <p>Review and send in your email app.</p>
          {draft && (
            <div role="status">
              If your app didn’t open, copy the draft below and email {email}.
              <textarea
                readOnly
                value={draft}
                rows="6"
                aria-label="Email draft"
                onFocus={(e) => e.target.select()}
              />
            </div>
          )}
        </div>
      </form>
    </section>
  );
}
function App() {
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
        <Services />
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
        <section id="about" className="wrap split">
          <h2>
            About me<em>.</em>
          </h2>
          <div>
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
        <Contact />
      </main>
      <footer className="wrap meta mono">
        © 2026 Manikanta Kesireddy
        <a href="#top">
          Back to top <Arrow angle={-90} />
        </a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
