import React from "react";
import "./Home.css";
import Hero from "../../components/Hero/Hero";
import About from "../About/About";
import Conferences from "../Conferences/Conferences";
import Book from "../Book/Book";
import Testimonials from "../Testimonials/Testimonials";
import Blog from "../Blog/Blog";

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <About />
      <Conferences />
      <Book />
      <Testimonials />
      <Blog />

      {/* CTA Final */}
      <section className="cta-final">
        <h2>Prêt à Passer à l'Action ?</h2>
        <p>Rejoignez le mouvement et transformez vos ambitions en réalité.</p>
        <div className="cta-buttons">
          <button className="cta-btn white">Réserver une intervention</button>
          <button className="cta-btn white">S'inscrire à la newsletter</button>
        </div>
      </section>
    </div>
  );
};

export default Home;
