import React, { useEffect } from "react";
import "./Skills.css";

const skills = [
  { name: "HTML", level: 95, icon: "📄" },
  { name: "CSS", level: 90, icon: "🎨" },
  { name: "React", level: 70, icon: "⚛️" },
  { name: "Node.js", level: 60, icon: "🟢" },
  { name: "JavaScript", level: 50, icon: "🟨" },
  { name: "Machine Learning", level: 30, icon: "🤖" },
];

const Skills: React.FC = () => {
  useEffect(() => {
    const skillFills = document.querySelectorAll<HTMLDivElement>(".skill-fill");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target as HTMLDivElement;
            const level = fill.getAttribute("data-level");
            fill.style.width = `${level}%`;
          }
        });
      },
      { threshold: 0.5 }
    );

    skillFills.forEach((fill) => observer.observe(fill));
  }, []);

  return (
    <section className="skills" id="skills">
      <h2>Mes compétences</h2>
      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-header">
              <span className="skill-icon">{skill.icon}</span>
              <span className="skill-name">{skill.name}</span>
              <span className="skill-level">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-fill" data-level={skill.level}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
