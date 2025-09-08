import React from "react";
import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  return (
    <section className="about container" id="about">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Me
      </motion.h2>

      <motion.p
        className="about-text"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Hi — I’m <strong>KRSS Manikanta</strong>, a B.Tech final year student focused on Data Science and Web Development.
        I love building projects that connect data and web UI to solve problems — recommendation systems, dashboards, and event apps.
      </motion.p>

      <motion.h3
        style={{ marginTop: 24 }}
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        Technical Skills
      </motion.h3>

      <motion.ul
        className="skills-list"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
      >
        {["Python", "SQL", "HTML / CSS / JavaScript", "React.js / Next.js", "Data Science & Machine Learning", "Supabase / Vercel / Git"].map((skill, index) => (
          <motion.li
            key={index}
            whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.1)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            {skill}
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
};

export default About;
