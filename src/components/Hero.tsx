import React from "react";
import "./Hero.css";

const Hero: React.FC = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>
          Salut, moi c’est <span>Rick Andy</span> 👋
        </h1>
        <p>
          Étudiant & Développeur passionné | React • Node.js • Machine Learning
        </p>
        <a href="#projects" className="hero-btn">
          Voir mes projets
        </a>
      </div>
    </section>
  );
};

export default Hero;
