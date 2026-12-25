import "./schedule.css";

const scheduleInfo = {
  Fr: { kicker: "ENTRAÎNEMENTS", title: "Le bon rythme pour progresser.", intro: "Retrouvez l’équipe chaque semaine à Bruxelles.", day: ["SAMEDI", "DIMANCHE", "INDIVIDUEL"], time: ["18h45 – 20h00", "16h45 – 18h30", "Sur rendez-vous"], place: ["Complexe Mounier · 1150", "Complexe Sport City · 1150", "Le mercredi"], notesTitle: "À prévoir", notes: ["Chaussures pour terrain synthétique extérieur et chaussures d’intérieur", "Pour les jeunes de 8 à 16 ans", "Entraînements encadrés par des formateurs qualifiés par la Fédération belge de football", "Langues : français, néerlandais et anglais"] },
  Nl: { kicker: "TRAININGEN", title: "Het juiste ritme om vooruit te gaan.", intro: "Train elke week samen in Brussel.", day: ["ZATERDAG", "ZONDAG", "INDIVIDUEEL"], time: ["18.45 – 20.00 uur", "16.45 – 18.30 uur", "Op afspraak"], place: ["Complexe Mounier · 1150", "Complexe Sport City · 1150", "Op woensdag"], notesTitle: "Wat meenemen", notes: ["Voetbalschoenen voor kunstgras buiten en indoorschoenen", "Voor jongeren van 8 tot 16 jaar", "Training door gekwalificeerde trainers van de Belgische Voetbalbond", "Talen: Frans, Nederlands en Engels"] },
  En: { kicker: "TRAINING", title: "The right rhythm to make progress.", intro: "Train with the team every week in Brussels.", day: ["SATURDAY", "SUNDAY", "INDIVIDUAL"], time: ["6:45–8:00 pm", "4:45–6:30 pm", "By appointment"], place: ["Complexe Mounier · 1150", "Complexe Sport City · 1150", "Wednesdays"], notesTitle: "What to bring", notes: ["Outdoor artificial-pitch boots and indoor shoes", "For young players aged 8 to 16", "Sessions led by coaches qualified by the Belgian Football Federation", "Languages: French, Dutch and English"] },
};

function Schedule({ lang }) {
  const text = scheduleInfo[lang] || scheduleInfo.En;
  return (
    <div className="schedule-page">
      <header className="page-heading"><p className="section-kicker"><span />{text.kicker}</p><h2>{text.title}</h2><p>{text.intro}</p></header>
      <div className="schedule-cards">
        {text.day.slice(1).map((day, visibleIndex) => {
          const index = visibleIndex + 1;
          return <article className="schedule-card" key={day}>
          <span className="schedule-day">{day}</span><h3>{text.time[index]}</h3><p className="schedule-place"><span aria-hidden="true">⌖</span>{text.place[index]}</p>
          {index === 1 && <a className="schedule-map-link" href="https://www.google.com/maps/place//data=!4m2!3m1!1s0x47c3db9d7a5e8761:0xf0cf230484aabe26?sa=X&ved=1t:8290&ictx=111" target="_blank" rel="noreferrer">Av. Salomé 2, 1150 Woluwe-Saint-Pierre<span aria-hidden="true">↗</span></a>}
          <span className="schedule-card-line" />
        </article>;
        })}
      </div>
      <section className="schedule-notes"><div><p className="section-kicker">BFA · BRUSSELS</p><h3>{text.notesTitle}</h3></div><ul>{text.notes.map((note) => <li key={note}>{note}</li>)}</ul></section>
    </div>
  );
}

export default Schedule;
