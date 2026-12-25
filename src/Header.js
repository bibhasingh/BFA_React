import { useState } from "react";

import { useMyLang } from "./Lang";
import { useContent } from "./Content";
import "./header.css";

function Header() {
  const { updateLangState } = useMyLang();
  const { content, updateContent } = useContent();
  const [buttonClick, setClick] = useState("Fr");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const setButtonClick = (value) => {
    // console.log(value);
    setClick(value);
    updateLangState(value);
  };

  const copy = {
    Fr: { eyebrow: "BRUXELLES · DEPUIS 2018", title: "Le football fait grandir.", text: "Un accompagnement sportif et éducatif pour aider chaque jeune à révéler son potentiel.", cta: "Rejoindre l’académie" },
    Nl: { eyebrow: "BRUSSEL · SINDS 2018", title: "Voetbal laat je groeien.", text: "Sportieve en educatieve begeleiding om elke jongere te helpen zijn potentieel te ontdekken.", cta: "Word lid van de academie" },
    En: { eyebrow: "BRUSSELS · EST. 2018", title: "Football helps you grow.", text: "Sports and educational support that helps every young player discover their potential.", cta: "Join the academy" },
  }[buttonClick];
  const navLabels = {
    Fr: { Home: "Accueil", Schedule: "Horaires", Gallery: "Galerie", Videos: "Vidéos", Registration: "Inscription", menu: "Menu" },
    Nl: { Home: "Home", Schedule: "Rooster", Gallery: "Galerij", Videos: "Video’s", Registration: "Registratie", menu: "Menu" },
    En: { Home: "Home", Schedule: "Schedule", Gallery: "Gallery", Videos: "Videos", Registration: "Registration", menu: "Menu" },
  }[buttonClick];
  const pages = ["Home", "Schedule", "Gallery", "Videos", "Registration"];
  const choosePage = (page) => {
    updateContent(page);
    setMobileMenuOpen(false);
  };
  const isHome = content === "Home";

  return (
    <header className={`header ${isHome ? "" : "header-compact"}`}>
      {isHome && <>
      <div className="hero-media" aria-hidden="true">
        <video className="background-video" autoPlay loop muted playsInline poster="team.jpeg">
          <source src="intro.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      </>}
      <div className="header-top">
        <button className="brand" onClick={() => updateContent("Home")} aria-label="Belgium Football Academy home">
          <img src="logo.jpeg" alt="" className="image" />
          <span className="brand-copy"><strong>Belgium Football</strong><small>ACADEMY · BRUSSELS</small></span>
        </button>
        <div className="languages" aria-label="Choose language">
          {["Fr", "Nl", "En"].map((language) => (
            <button key={language} type="button" className={`buttonLang ${buttonClick === language ? "active" : "inactive"}`} aria-pressed={buttonClick === language} onClick={() => setButtonClick(language)}>
              {language.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <nav className="header-navigation" aria-label="Main navigation">
        <button className="header-mobile-menu" type="button" aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span aria-hidden="true">☰</span>{navLabels.menu}
        </button>
        <div className={`header-nav-links ${mobileMenuOpen ? "is-open" : ""}`}>
          {pages.map((page) => <button key={page} type="button" className={`header-nav-link ${content === page ? "is-active" : ""}`} aria-current={content === page ? "page" : undefined} onClick={() => choosePage(page)}>{navLabels[page]}</button>)}
        </div>
      </nav>
      {isHome && <div className="hero-content">
        <p className="hero-eyebrow"><span />{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="hero-description">{copy.text}</p>
        <button className="hero-cta" onClick={() => updateContent("Registration")}>{copy.cta}<span aria-hidden="true">↗</span></button>
      </div>}
      {isHome && <div className="hero-flag" aria-hidden="true"><i /><i /><i /></div>}
    </header>
  );
}
export default Header;
