import React from "react";
import "./Conferences.css";
import Card from "../../components/Card/Card";

// Icônes MUI
import SchoolIcon from "@mui/icons-material/School";
import PublicSpeakingIcon from "@mui/icons-material/RecordVoiceOver";
import BusinessIcon from "@mui/icons-material/BusinessCenter";
import PsychologyIcon from "@mui/icons-material/Psychology";

const Conferences = () => {
  const conferences = [
    {
      icon: <SchoolIcon />,
      title: "Leadership et Vision",
      description: "Apprenez à inspirer et guider vos équipes vers le succès.",
      duration: "2h",
      audience: "Managers, étudiants, leaders",
    },
    {
      icon: <PublicSpeakingIcon />,
      title: "Art de la Prise de Parole",
      description: "Développez votre charisme et impactez vos auditoires.",
      duration: "1h30",
      audience: "Conférenciers, formateurs, étudiants",
    },
    {
      icon: <BusinessIcon />,
      title: "Entrepreneuriat et Innovation",
      description: "Découvrez les clés pour transformer vos idées en projets.",
      duration: "2h",
      audience: "Entrepreneurs, startups, étudiants",
    },
    {
      icon: <PsychologyIcon />,
      title: "Développement Personnel",
      description: "Boostez votre confiance et atteignez vos objectifs.",
      duration: "1h",
      audience: "Tout public",
    },
  ];

  return (
    <section className="conferences">
      <h2 className="section-title">Mes Conférences</h2>
      <div className="conference-grid">
        {conferences.map((conf, index) => (
          <Card
            key={index}
            icon={conf.icon}
            title={conf.title}
            description={conf.description}
            duration={conf.duration}
            audience={conf.audience}
          />
        ))}
      </div>
    </section>
  );
};

export default Conferences;
