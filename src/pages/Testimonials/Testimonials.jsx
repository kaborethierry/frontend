import React from "react";
import Slider from "react-slick";
import "./Testimonials.css";
import StarIcon from "@mui/icons-material/Star";

// Images de participants
import client1 from "../../assets/images/client1.jpg";
import client2 from "../../assets/images/client2.jpg";
import client3 from "../../assets/images/client3.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      photo: client1,
      name: "OUEDRAOGO Emmanuel",
      title: "CEO, VisionCorp",
      quote:
        "Une expérience inoubliable ! J’ai appris à transformer mes idées en projets concrets grâce à ses conférences.",
    },
    {
      photo: client2,
      name: "Amina Traoré",
      title: "Directrice RH, TalentPlus",
      quote:
        "Un conférencier inspirant qui captive son auditoire. Ses formations ont boosté la motivation de toute mon équipe.",
    },
    {
      photo: client3,
      name: "David ZONGO",
      title: "Entrepreneur",
      quote:
        "Son livre et ses interventions m’ont donné la confiance nécessaire pour lancer mon entreprise.",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <section className="testimonials">
      <h2 className="section-title">Témoignages</h2>
      <Slider {...settings}>
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card">
            <div className="testimonial-photo">
              <img src={t.photo} alt={t.name} />
            </div>
            <p className="testimonial-quote">
              <span className="quote-mark">“</span>
              {t.quote}
              <span className="quote-mark">”</span>
            </p>
            <div className="testimonial-info">
              <h3>{t.name}</h3>
              <p>{t.title}</p>
            </div>
            <div className="testimonial-stars">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Testimonials;
