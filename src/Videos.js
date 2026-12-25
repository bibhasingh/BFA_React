import "./videos.css";

const videoCopy = {
  Fr: { kicker: "BFA EN VIDÉO", title: "Nos entraînements en mouvement.", description: "Découvrez les séances, les exercices et l’énergie de l’académie.", play: "Lire la vidéo", videos: ["Séance 1", "Séance 2", "Séance 3", "Séance 4"] },
  Nl: { kicker: "BFA IN BEELD", title: "Onze trainingen in beweging.", description: "Ontdek de trainingen, oefeningen en energie van de academie.", play: "Video afspelen", videos: ["Training 1", "Training 2", "Training 3", "Training 4"] },
  En: { kicker: "BFA IN VIDEO", title: "Our training in motion.", description: "Explore academy sessions, exercises and team energy.", play: "Play video", videos: ["Session 1", "Session 2", "Session 3", "Session 4"] },
};

function Videos({ lang }) {
  const text = videoCopy[lang] || videoCopy.En;

  return (
    <div className="videos-page">
      <header className="page-heading">
        <p className="section-kicker"><span />{text.kicker}</p>
        <h2>{text.title}</h2>
        <p>{text.description}</p>
      </header>
      <div className="video-grid">
        {[1, 2, 3, 4].map((number) => (
          <article className="video-card" key={number}>
            <div className="video-frame">
              <video controls preload="metadata" playsInline poster="team.jpeg">
                <source src={`vid${number}.mp4`} type="video/mp4" />
                {text.play}
              </video>
            </div>
            <div className="video-card-meta">
              <span>0{number}</span>
              <h3>{text.videos[number - 1]}</h3>
              <span className="video-arrow" aria-hidden="true">↗</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Videos;
