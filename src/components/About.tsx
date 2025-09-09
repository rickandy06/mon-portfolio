import React from "react";
import "./About.css";

const About: React.FC = () => {
  return (
    <section className="about" id="about">
      <h2>À propos de moi</h2>
      <div className="cards-container">
        <div className="card">
          <h3>🎓 Formation</h3>
          <p>
            Étudiant en informatique, passionné par le développement web et
            l'IA.
          </p>
        </div>
        <div className="card">
          <h3>💻 Compétences</h3>
          <p>React, Node.js, HTML, CSS, JavaScript, Machine Learning.</p>
        </div>
        <div className="card">
          <h3>🚀 Projets</h3>
          <p>
            Création de portfolios, applications web et systèmes de prédiction.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
