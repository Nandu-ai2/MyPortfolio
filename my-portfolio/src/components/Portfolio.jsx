import React from "react";
import { motion } from "framer-motion";
import "./Portfolio.css";

const portfolioData = [
  {
    title: "Pixem Events",
    description: "Next.js + Supabase events platform with auth, search, and RSVP.",
    link: "https://pixem-events.vercel.app/",
  },
  {
    title: "Movie Recommendation System",
    description: "Content-based recommender (Python, ML).",
    link: "https://github.com/Nandu-ai2/Movie-Recommendation-System",
  },
  {
    title: "QuantumMed",
    description: "AI-powered healthcare assistant (repo).",
    link: "https://github.com/Nandu-ai2/QuantumMed",
  },
  {
    title: "MetaLearning-AutoML",
    description: "Automated ML pipeline using meta-learning.",
    link: "https://github.com/Nandu-ai2/MetaLearning-AutoML",
  },
  {
    title: "Portfolio Website",
    description: "My live portfolio (this site).",
    link: "https://portfolio-website-gilt-psi-98.vercel.app/",
  },
  {
    title: "GitHub (All repos)",
    description: "Explore all my repositories and dashboards.",
    link: "https://github.com/Nandu-ai2?tab=repositories",
  },
];

const Portfolio = () => {
  return (
    <section className="portfolio container" id="portfolio">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Projects
      </motion.h2>

      <div className="portfolio-grid">
        {portfolioData.map((item, i) => (
          <motion.div
            className="portfolio-card"
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.8 }}
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <a
              className="project-link"
              href={item.link}
              target="_blank"
              rel="noreferrer"
            >
              🔗 View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
