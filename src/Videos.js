import "./videos.css";
import { useEffect, useRef, useState } from "react";

const videoCopy = {
  Fr: { kicker: "BFA EN VIDÉO", title: "Nos entraînements en mouvement.", description: "Découvrez les séances, les exercices et l’énergie de l’académie.", play: "Lire la vidéo", videos: ["Séance 1", "Séance 2", "Séance 3", "Séance 4"] },
  Nl: { kicker: "BFA IN BEELD", title: "Onze trainingen in beweging.", description: "Ontdek de trainingen, oefeningen en energie van de academie.", play: "Video afspelen", videos: ["Training 1", "Training 2", "Training 3", "Training 4"] },
  En: { kicker: "BFA IN VIDEO", title: "Our training in motion.", description: "Explore academy sessions, exercises and team energy.", play: "Play video", videos: ["Session 1", "Session 2", "Session 3", "Session 4"] },
};

function VideoCard({ number, title, playLabel }) {
  const videoRef = useRef(null);
  const [poster, setPoster] = useState("team.jpeg");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const captureFrame = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, video.videoWidth);
        canvas.height = Math.max(1, video.videoHeight);
        canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
        setPoster(canvas.toDataURL("image/jpeg", 0.82));
      } catch (_) {
        // Keep the existing team image as a safe fallback.
      }
    };

    const prepareFrame = () => {
      if (video.readyState >= 2) {
        video.currentTime = video.duration > 1 ? Math.min(1, video.duration / 3) : 0;
      }
    };

    video.addEventListener("loadeddata", prepareFrame);
    video.addEventListener("seeked", captureFrame);
    return () => {
      video.removeEventListener("loadeddata", prepareFrame);
      video.removeEventListener("seeked", captureFrame);
    };
  }, []);

  const playVideo = async () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    video.controls = true;
    video.currentTime = 0;
    try {
      await video.play();
    } catch (_) {
      // iOS may require the native controls to begin playback.
    }
  };

  return (
    <article className="video-card">
      <div className={`video-frame ${started ? "is-started" : ""}`}>
        {!started && <img className="video-poster" src={poster} alt={`${title} thumbnail`} />}
        <video ref={videoRef} controls={started} preload="metadata" muted playsInline poster={poster}>
          <source src={`vid${number}.mp4`} type="video/mp4" />
          {playLabel}
        </video>
        {!started && (
          <button type="button" className="video-play-button" onClick={playVideo} aria-label={`${playLabel}: ${title}`}>
            <span aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <div className="video-card-meta">
        <span>0{number}</span>
        <h3>{title}</h3>
        <span className="video-arrow" aria-hidden="true">↗</span>
      </div>
    </article>
  );
}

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
          <VideoCard
            key={number}
            number={number}
            title={text.videos[number - 1]}
            playLabel={text.play}
          />
        ))}
      </div>
    </div>
  );
}

export default Videos;
