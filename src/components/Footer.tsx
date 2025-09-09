import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Rick Andy. Tous droits réservés.</p>
      <div className="socials">
        <a href="#" target="_blank">
          LinkedIn
        </a>
        <a href="#" target="_blank">
          GitHub
        </a>
      </div>
    </footer>
  );
};

export default Footer;
