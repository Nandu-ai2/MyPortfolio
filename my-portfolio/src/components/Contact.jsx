import React from "react";
import { motion } from "framer-motion";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact container" id="contact">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Contact Me
      </motion.h2>

      <motion.div
        className="contact-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <a
          className="contact-btn"
          href="mailto:kesireddynandu09@gmail.com"
        >
          📧 Email Me
        </a>
        <a
          className="contact-btn"
          href="https://github.com/Nandu-ai2"
          target="_blank"
          rel="noreferrer"
        >
          💻 GitHub
        </a>
        <a
          className="contact-btn"
          href="https://portfolio-website-gilt-psi-98.vercel.app/"
          target="_blank"
          rel="noreferrer"
        >
          🌐 Portfolio
        </a>
      </motion.div>
    </section>
  );
};

export default Contact;
