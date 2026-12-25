import Home from "./Home";
import Schedule from "./Schedule";
import Gallery from "./Gallery";
import Registration from "./Registration";
import Videos from "./Videos";
import { useMyLang } from "./Lang";
import { useContent } from "./Content";
import "./menu.css";

function Menu() {
  const { myCurrentLang } = useMyLang();
  const { content } = useContent();

  return (
    <main className={`menu ${content === "Home" ? "home-active" : "page-active"}`}>
      <section className="contentBody" key={content}>
        {content === "Home" ? <Home lang={myCurrentLang} /> : null}
        {content === "Schedule" ? <Schedule lang={myCurrentLang} /> : null}
        {content === "Gallery" ? <Gallery lang={myCurrentLang} /> : null}
        {content === "Registration" ? (
          <Registration lang={myCurrentLang} />
        ) : null}
        {content === "Videos" ? <Videos lang={myCurrentLang} /> : null}
      </section>
    </main>
  );
}

export default Menu;
