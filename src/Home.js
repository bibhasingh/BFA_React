import "./home.css";
import Notice from "./Notice";

const content = {
  Fr: {
    kicker: "NOTRE APPROCHE", title: "Former des joueurs. Faire grandir des personnes.",
    intro: "Créée en janvier 2018 à Bruxelles, la Belgium Football Academy associe apprentissage du football, éducation et développement personnel pour les jeunes de 8 à 16 ans.",
    pillarsTitle: "Un parcours complet, sur et en dehors du terrain", pillars: [
      ["01", "Éducation", "L’académie encourage la réussite scolaire et accompagne les jeunes dans leur parcours éducatif."],
      ["02", "Initiation & préformation", "Des bases physiques et techniques solides pour progresser avec confiance."],
      ["03", "Formation football", "Des séances structurées autour de la technique, de la tactique et de la condition physique."],
    ],
    coachLabel: "ENCADREMENT", coachTitle: "Un encadrement pensé pour progresser", coach: "Les entraînements spécifiques sont planifiés et organisés par Marso Younesse, entraîneur qualifié par la Fédération belge de football. Les ateliers couvrent la technique de course, le renforcement musculaire, le travail technique et la tactique.",
    futureLabel: "NOTRE AMBITION", futureTitle: "Donner à chacun les moyens d’aller plus loin", future: "La BFA souhaite développer un centre de formation bien structuré, soutenir le potentiel de chaque jeune et proposer un suivi sportif adapté, avec le football comme point de départ d’une éducation plus large.",
  },
  Nl: {
    kicker: "ONZE AANPAK", title: "Spelers opleiden. Mensen laten groeien.",
    intro: "De Belgium Football Academy werd in januari 2018 in Brussel opgericht en combineert voetbal, onderwijs en persoonlijke ontwikkeling voor jongeren van 8 tot 16 jaar.",
    pillarsTitle: "Een volledig traject, op en naast het veld", pillars: [
      ["01", "Onderwijs", "De academie stimuleert schoolsucces en begeleidt jongeren tijdens hun opleiding."],
      ["02", "Sportinitiatie & vooropleiding", "Een sterke fysieke en technische basis om met vertrouwen vooruitgang te boeken."],
      ["03", "Voetbalopleiding", "Gestructureerde trainingen rond techniek, tactiek en fysieke conditie."],
    ],
    coachLabel: "BEGELEIDING", coachTitle: "Begeleiding gericht op vooruitgang", coach: "De specifieke trainingen worden gepland en georganiseerd door Marso Younesse, een trainer met een kwalificatie van de Belgische Voetbalbond. De workshops omvatten looptechniek, spierversterking, technische oefeningen en tactiek.",
    futureLabel: "ONZE AMBITIE", futureTitle: "Iedereen de kans geven om verder te groeien", future: "BFA wil een goed gestructureerd opleidingscentrum ontwikkelen, het potentieel van elke jongere ondersteunen en aangepaste sportbegeleiding bieden, met voetbal als startpunt voor een bredere vorming.",
  },
  En: {
    kicker: "OUR APPROACH", title: "Developing players. Helping people grow.",
    intro: "Founded in Brussels in January 2018, Belgium Football Academy brings together football, education and personal development for young people aged 8–16.",
    pillarsTitle: "A complete journey, on and off the pitch", pillars: [
      ["01", "Education", "The academy encourages school achievement and supports young people in their education."],
      ["02", "Introduction & pre-training", "A strong physical and technical foundation to build confidence and progress."],
      ["03", "Football training", "Structured sessions focused on technique, tactics and physical conditioning."],
    ],
    coachLabel: "COACHING", coachTitle: "Coaching designed to help players improve", coach: "Specific sessions are planned and led by Marso Younesse, a coach qualified by the Belgian Football Federation. Workshops include running technique, strength and conditioning, technical drills and tactics.",
    futureLabel: "OUR AMBITION", futureTitle: "Helping every player reach their potential", future: "BFA aims to develop a well-structured training centre, support each young player’s potential and provide appropriate sporting guidance, using football as a foundation for broader development.",
  },
};

function Home({ lang }) {
  const text = content[lang] || content.En;
  return (
    <div className="home">
      <section className="home-intro">
        <p className="section-kicker"><span />{text.kicker}</p>
        <h2 className="home-title">{text.title}</h2>
        <p className="home-lead">{text.intro}</p>
        <Notice />
      </section>
      <section className="pillars-section">
        <div className="section-heading"><p className="section-kicker">BFA · BRUSSELS</p><h2>{text.pillarsTitle}</h2></div>
        <div className="pillar-grid">
          {text.pillars.map(([number, title, description]) => (
            <article className="pillar-card" key={number}><span className="pillar-number">{number}</span><h3>{title}</h3><p>{description}</p><span className="pillar-rule" /></article>
          ))}
        </div>
      </section>
      <section className="story-grid">
        <article className="story-card coach-card"><p className="section-kicker">{text.coachLabel}</p><h2>{text.coachTitle}</h2><p>{text.coach}</p><div className="story-mark" aria-hidden="true">BFA<span> / </span>2018</div></article>
        <article className="story-card ambition-card"><p className="section-kicker">{text.futureLabel}</p><h2>{text.futureTitle}</h2><p>{text.future}</p></article>
      </section>
    </div>
  );
}

export default Home;
