import React, { useEffect } from "react";
import "./Projects.css";

// Import des images
import project1 from "../assets/images/project1.jpg";
import project2 from "../assets/images/project2.png";
import project5 from "../assets/images/project5.jpg";

const projects = [
  {
    name: "Portfolio React",
    description: "Mon portfolio personnel développé en React et CSS.",
    link: "#",
    image: project1,
  },
  {
    name: "Retail Stock ML",
    description: "Système de prédiction de stock utilisant Machine Learning.",
    link: "#",
    image: project2,
  },
  {
    name: "Blog Node.js",
    description: "Application web de blog avec Node.js et Express.",
    link: "#",
    image: project5,
  },
];

const Projects: React.FC = () => {
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLDivElement>(".project-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.3 }
    );

    cards.forEach((card) => observer.observe(card));
  }, []);
  return (
    <section className="projects" id="projects">
      <h2>Mes Projets</h2>
      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.name}>
            <img src={project.image} alt={project.name} />
            <div className="project-info">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <a href={project.link} className="project-btn">
                Voir le projet
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
