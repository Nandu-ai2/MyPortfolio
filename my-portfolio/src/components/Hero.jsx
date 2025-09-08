import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="container hero-content">
        
        {/* Heading Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Hello, I'm{" "}
          <span className="highlight">KRSS Manikanta</span>
        </motion.h1>

        {/* Subtitle Animation */}
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          B.Tech Final Year Student | Data Science Enthusiast | I build
          <span className="keyword"> data-driven web apps</span> &{" "}
          <span className="keyword">dashboards</span>.
        </motion.p>

        {/* Buttons Animation */}
        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <a className="btn btn-primary" href="#portfolio">
            🚀 View My Work
          </a>
          <a className="btn btn-outline" href="#contact">
            🤝 Hire Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
