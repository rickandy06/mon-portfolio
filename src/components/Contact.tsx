import React, { useState, useEffect } from "react";
import "./Contact.css";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Merci ${formData.name}, votre message a été envoyé !`);
    setFormData({ name: "", email: "", message: "" });
  };

  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>(".contact-form");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && form) {
            form.classList.add("show");
          }
        });
      },
      { threshold: 0.3 }
    );
    if (form) observer.observe(form);
  }, []);

  return (
    <section className="contact" id="contact">
      <h2>Contactez-moi</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Votre nom"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Votre email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Votre message"
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button type="submit" className="contact-btn">
          Envoyer
        </button>
      </form>
    </section>
  );
};

export default Contact;
