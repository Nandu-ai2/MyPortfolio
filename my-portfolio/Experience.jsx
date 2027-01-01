import React from "react";

const asset = (name) => import.meta.env.BASE_URL + "experience/" + name;

const internships = [
  {
    employer: "Extion Infotech",
    role: "Data Science Intern",
    date: "14 Oct – 19 Nov 2024",
    duration: "1 month, 5 days",
    project: "Stock Analysis",
    description:
      "I explored stock price data in Python and used charts to compare changes over time.",
    skills: ["Python", "Data analysis", "Data visualization"],
    image: "extion",
  },
  {
    employer: "YBI Foundation",
    role: "Data Science & Machine Learning Intern",
    date: "Sep – Oct 2024 · Completed 31 Oct",
    duration: "1 month",
    project: "Movie Recommendation System",
    description:
      "I prepared and explored movie data, then built a system to suggest similar films.",
    skills: ["Python", "Machine learning", "Data preprocessing"],
    image: "ybi",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="wrap experience-section"
    >
      <div className="heading experience-heading">
        <h2 id="experience-title">
          Experience<em>.</em>
        </h2>
        <span className="mono">02 internship certificates / 2024</span>
      </div>
      <p className="experience-intro">
        Two internships where I applied data science to stock prices and movie
        recommendations.
      </p>
      <div className="experience-grid">
        {internships.map((item, index) => (
          <div className="internship-card" key={item.employer}>
            <div className="internship-meta mono">
              <span>0{index + 1} / Internship</span>
              <span>{item.duration}</span>
            </div>
            <div className="internship-content">
              <h3>{item.employer}</h3>
              <p className="internship-role">{item.role}</p>
              <span className="internship-date mono">{item.date}</span>
              <p>{item.description}</p>
              <p className="internship-project">
                Project <span>{item.project}</span>
              </p>
              <div className="internship-skills" aria-label="Key skills">
                {item.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
            <a
              className="certificate-frame"
              href={asset(item.image + "-original.jpg")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                "View full " +
                item.employer +
                " internship certificate (opens in new tab)"
              }
            >
              <img
                src={asset(item.image + ".webp")}
                width="1400"
                height={item.image === "ybi" ? 990 : 989}
                loading="lazy"
                decoding="async"
                alt={
                  item.employer +
                  " internship completion certificate for Manikanta"
                }
              />
              <span className="certificate-caption">
                <span className="mono">Original completion certificate</span>
                <span aria-hidden="true">View full image ↗</span>
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Portrait() {
  return (
    <figure className="profile-portrait">
      <a
        href={asset("manikanta.jpg")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open original photograph of Manikanta Kesireddy (opens in new tab)"
      >
        <img
          src={asset("manikanta.webp")}
          width="720"
          height="960"
          loading="lazy"
          decoding="async"
          alt="Manikanta Kesireddy giving a presentation in a dark blazer"
        />
      </a>
      <figcaption className="mono">
        <span>Manikanta Kesireddy</span>
        <span>Hyderabad, India</span>
      </figcaption>
    </figure>
  );
}
