import React, { useEffect, useState } from "react";
import "./gallery.css";

const images = Array.from({ length: 12 }, (_, index) => `bfa${index + 1}.jpg`);
const galleryText = {
  Fr: { kicker: "LA VIE BFA", title: "Le football en images.", description: "Des moments de travail, d’énergie et de jeu partagé.", close: "Fermer", previous: "Photo précédente", next: "Photo suivante", photo: "Photo" },
  Nl: { kicker: "BFA IN BEELD", title: "Voetbal in beeld.", description: "Momenten van training, energie en samen spelen.", close: "Sluiten", previous: "Vorige foto", next: "Volgende foto", photo: "Foto" },
  En: { kicker: "BFA IN ACTION", title: "Football, in pictures.", description: "A few moments of hard work, energy and shared play.", close: "Close", previous: "Previous photo", next: "Next photo", photo: "Photo" },
};

function Gallery({ lang }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(null);
  const text = galleryText[lang] || galleryText.En;
  const isOpen = currentImageIndex !== null;
  const goToPrevious = () => setCurrentImageIndex((index) => (index - 1 + images.length) % images.length);
  const goToNext = () => setCurrentImageIndex((index) => (index + 1) % images.length);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setCurrentImageIndex(null);
      if (event.key === "ArrowLeft") goToPrevious();
      if (event.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.classList.add("lightbox-open");
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("lightbox-open");
    };
  }, [isOpen]);

  return (
    <div className="gallery-page">
      <header className="page-heading"><p className="section-kicker"><span />{text.kicker}</p><h2>{text.title}</h2><p>{text.description}</p></header>
      <div className="gallery">
        {images.map((image, index) => <button key={image} type="button" className={`gallery-tile gallery-tile-${index % 6}`} onClick={() => setCurrentImageIndex(index)} aria-label={`${text.photo} ${index + 1}`}>
          <img src={image} alt={`${text.photo} ${index + 1}`} loading="lazy" /><span className="gallery-zoom" aria-hidden="true">↗</span>
        </button>)}
      </div>
      {isOpen && <div className="modal" role="dialog" aria-modal="true" aria-label={`${text.photo} ${currentImageIndex + 1}`} onClick={() => setCurrentImageIndex(null)}>
        <button type="button" onClick={() => setCurrentImageIndex(null)} className="modal-close" aria-label={text.close}>×</button>
        <button type="button" onClick={(event) => { event.stopPropagation(); goToPrevious(); }} className="modal-prev" aria-label={text.previous}>‹</button>
        <img src={images[currentImageIndex]} alt={`${text.photo} ${currentImageIndex + 1}`} className="modal-image" onClick={(event) => event.stopPropagation()} />
        <button type="button" onClick={(event) => { event.stopPropagation(); goToNext(); }} className="modal-next" aria-label={text.next}>›</button>
        <p className="modal-count">{String(currentImageIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</p>
      </div>}
    </div>
  );
}

export default Gallery;
