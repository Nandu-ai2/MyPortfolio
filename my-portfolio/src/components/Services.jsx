import React from "react";
import { motion } from "framer-motion";
import "./Services.css";

const Services = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="services container" id="skills">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        What I Do
      </motion.h2>

      <motion.div
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="service-card" variants={cardVariants}>
          <h3>Frontend Development</h3>
          <p>
            Building responsive, interactive web apps with{" "}
            <span className="highlight">React</span> and{" "}
            <span className="highlight">Next.js</span>.
          </p>
        </motion.div>

        <motion.div className="service-card" variants={cardVariants}>
          <h3>Data Science</h3>
          <p>
            Modeling, analysis, and{" "}
            <span className="highlight">ML pipelines</span> for practical
            solutions.
          </p>
        </motion.div>

        <motion.div className="service-card" variants={cardVariants}>
          <h3>Dashboards & Projects</h3>
          <p>
            Designing dashboards and deploying projects like{" "}
            <span className="highlight">Pixem Events</span> and{" "}
            <span className="highlight">analytics dashboards</span>.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Services;
