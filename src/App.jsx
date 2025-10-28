import React from "react";
import "./App.css";

// Import de la Navbar
import Navbar from "./components/Navbar/Navbar";
// Import de la page d'accueil
import Home from "./pages/Home/Home";

function App() {
  return (
    <>
      {/* Navbar toujours visible en haut */}
      <Navbar />

      {/* Contenu principal */}
      <main style={{ marginTop: "80px" }}>
        <Home />
      </main>
    </>
  );
}

export default App;
