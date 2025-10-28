import React from "react";
import "./Blog.css";

// Images d’articles (mets tes vraies images dans assets/images/)
import article1 from "../../assets/images/article1.jpg";
import article2 from "../../assets/images/article2.jpg";
import article3 from "../../assets/images/article3.jpg";

const Blog = () => {
  const articles = [
    {
      image: article1,
      category: "Leadership",
      title: "Les 5 clés d’un leadership inspirant",
      date: "15 Octobre 2025",
      excerpt: "Découvrez comment développer un leadership qui motive et inspire vos équipes au quotidien.",
      link: "#",
    },
    {
      image: article2,
      category: "Digital",
      title: "L’impact du digital sur la formation",
      date: "10 Octobre 2025",
      excerpt: "Le numérique transforme la manière dont nous apprenons et transmettons le savoir.",
      link: "#",
    },
    {
      image: article3,
      category: "Développement Personnel",
      title: "Construire une discipline durable",
      date: "05 Octobre 2025",
      excerpt: "La discipline est la clé de la réussite. Voici des stratégies pour la renforcer chaque jour.",
      link: "#",
    },
  ];

  return (
    <section className="blog">
      <h2 className="section-title">Dernières Actualités</h2>
      <div className="blog-grid">
        {articles.map((article, index) => (
          <div key={index} className="blog-card">
            <div className="blog-image">
              <img src={article.image} alt={article.title} />
              <span className={`badge ${article.category.toLowerCase().replace(" ", "-")}`}>
                {article.category}
              </span>
            </div>
            <div className="blog-content">
              <h3 className="blog-title">{article.title}</h3>
              <p className="blog-date">{article.date}</p>
              <p className="blog-excerpt">{article.excerpt}</p>
              <a href={article.link} className="blog-link">Lire plus →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
