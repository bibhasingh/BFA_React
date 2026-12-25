import "./footer.css";
import { useMyLang } from "./Lang";

const footerCopy = {
  Fr: { locations: "Nos terrains", contact: "Contact", social: "Suivez la BFA", person: "Personne de contact", rights: "Football, éducation et progression depuis 2018." },
  Nl: { locations: "Onze locaties", contact: "Contact", social: "Volg BFA", person: "Contactpersoon", rights: "Voetbal, onderwijs en vooruitgang sinds 2018." },
  En: { locations: "Our locations", contact: "Contact", social: "Follow BFA", person: "Contact person", rights: "Football, education and development since 2018." },
};

function Footer() {
  const { myCurrentLang } = useMyLang();
  const text = footerCopy[myCurrentLang] || footerCopy.En;
  return (
    <footer className="footer">
      <div className="footer-main">
        <section className="footdiv"><h2 className="foothead">{text.locations}</h2><a className="footer-location" href="https://www.google.com/maps/place//data=!4m2!3m1!1s0x47c3db9d7a5e8761:0xf0cf230484aabe26?sa=X&ved=1t:8290&ictx=111" target="_blank" rel="noreferrer">Avenue Salomé 2<br />1150 Brussels <span aria-hidden="true">↗</span></a></section>
        <section className="footdiv"><h2 className="foothead">{text.contact}</h2><p>{text.person}: Sacha Frances</p><a className="footer-email" href="mailto:belgiumfootballacademy2105@gmail.com">belgiumfootballacademy2105@gmail.com</a><a className="footer-phone" href="tel:+32484977155">+32 484 97 71 55</a></section>
        <section className="footdiv"><h2 className="foothead">{text.social}</h2><div className="social-links">
          <a href="https://wa.me/32484977155" target="_blank" rel="noreferrer" aria-label="WhatsApp"><img src="wa.jpeg" alt="" className="logo" /></a>
          <a href="https://www.facebook.com/p/Belgium-Football-Academy-100063772592913/" target="_blank" rel="noreferrer" aria-label="Facebook"><img src="fb.jpeg" alt="" className="logo" /></a>
          <a href="https://m.me/100063772592913" target="_blank" rel="noreferrer" aria-label="Messenger"><img src="mess.jpeg" alt="" className="logo" /></a>
        </div></section>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Belgium Football Academy</span><span>{text.rights}</span><span className="footer-belgium"><i /><i /><i /></span></div>
    </footer>
  );
}
export default Footer;
