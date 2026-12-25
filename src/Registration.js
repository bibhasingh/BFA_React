import "./registration.css";
import emailjs from "emailjs-com";
import React, { useState } from "react";

const labels = {
  Fr: { title: "Inscription", intro: "Faites le premier pas. Présentez-nous votre jeune joueur.", personal: "Informations du joueur", playerLast: "Nom", playerFirst: "Prénom", dob: "Date de naissance", height: "Taille (cm)", weight: "Poids (kg)", football: "Profil football", position: "Position", positionOptions: ["Sélectionnez une option", "Attaquant", "Milieu de terrain", "Gardien / Gardienne"], foot: "Pied préféré", footOptions: ["Sélectionnez une option", "Gauche", "Droit"], club: "Club actuel", contact: "Coordonnées du parent / tuteur", email: "E-mail", phone: "Téléphone", days: "Jours d’entraînement", dayOptions: ["Sélectionnez une option", "Dimanche (16h45 à 18h30, Complexe Sport City)", "Entraînement individuel (sur rendez-vous le mercredi)", "Dimanche et entraînement individuel"], photo: "Photo du joueur", photoHint: "Choisissez une image (JPG, PNG ou autre format courant).", message: "Message (facultatif)", messageHint: "Partagez toute information utile avec l’équipe.", submit: "Envoyer la demande", sending: "Envoi en cours…", success: "Merci pour votre demande. Nous vous contacterons bientôt.", required: "Les champs marqués d’un astérisque sont obligatoires." },
  Nl: { title: "Registratie", intro: "Zet de eerste stap. Vertel ons over je jonge speler.", personal: "Gegevens van de speler", playerLast: "Achternaam", playerFirst: "Voornaam", dob: "Geboortedatum", height: "Lengte (cm)", weight: "Gewicht (kg)", football: "Voetbalprofiel", position: "Positie", positionOptions: ["Selecteer een optie", "Aanvaller", "Middenvelder", "Doelman / keepster"], foot: "Voorkeursvoet", footOptions: ["Selecteer een optie", "Links", "Rechts"], club: "Huidige club", contact: "Contactgegevens ouder / voogd", email: "E-mail", phone: "Telefoon", days: "Trainingsdagen", dayOptions: ["Selecteer een optie", "Zondag (16.45–18.30 uur, Complexe Sport City)", "Individuele training (op afspraak op woensdag)", "Zondag en individuele training"], photo: "Foto van de speler", photoHint: "Kies een afbeelding (JPG, PNG of een gangbaar formaat).", message: "Bericht (optioneel)", messageHint: "Deel nuttige informatie met het team.", submit: "Aanvraag verzenden", sending: "Bezig met verzenden…", success: "Bedankt voor je aanvraag. We nemen snel contact op.", required: "Velden met een sterretje zijn verplicht." },
  En: { title: "Registration", intro: "Take the first step. Tell us about your young player.", personal: "Player information", playerLast: "Last name", playerFirst: "First name", dob: "Date of birth", height: "Height (cm)", weight: "Weight (kg)", football: "Football profile", position: "Position", positionOptions: ["Select an option", "Striker", "Midfielder", "Goalkeeper"], foot: "Preferred foot", footOptions: ["Select an option", "Left", "Right"], club: "Current club", contact: "Parent / guardian contact", email: "Email", phone: "Phone", days: "Training days", dayOptions: ["Select an option", "Sunday (4:45–6:30 pm, Complexe Sport City)", "Individual training (by appointment on Wednesday)", "Sunday and individual training"], photo: "Player photo", photoHint: "Choose an image (JPG, PNG or another common format).", message: "Message (optional)", messageHint: "Share any useful information with the team.", submit: "Send registration", sending: "Sending…", success: "Thank you for your request. We will contact you soon.", required: "Fields marked with an asterisk are required." },
};

function optimizeBase64(base64String, maxWidth = 50, maxHeight = 60) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = base64String;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      let width = img.width;
      let height = img.height;
      if (width > maxWidth) { height *= maxWidth / width; width = maxWidth; }
      if (height > maxHeight) { width *= maxHeight / height; height = maxHeight; }
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL("image/png"));
    };
  });
}

function Registration({ lang }) {
  const text = labels[lang] || labels.En;
  const [formData, setFormData] = useState({ lastName: "", firstName: "", dob: "", height: "", weight: "", position: "", foot: "", currentClub: "", email: "", phone: "", trainingChoice: "", message: "" });
  const [errors, setErrors] = useState({});
  const [photoFile, setPhotoFile] = useState(null);
  const [status, setStatus] = useState("idle");

  const validate = () => {
    const nextErrors = {};
    if (!formData.lastName.trim()) nextErrors.lastName = true;
    if (!formData.firstName.trim()) nextErrors.firstName = true;
    if (!formData.dob) nextErrors.dob = true;
    if (!formData.height || isNaN(formData.height)) nextErrors.height = true;
    if (!formData.weight || isNaN(formData.weight)) nextErrors.weight = true;
    if (!formData.position) nextErrors.position = true;
    if (!formData.foot) nextErrors.foot = true;
    if (!formData.currentClub.trim()) nextErrors.currentClub = true;
    if (!formData.email || !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) nextErrors.email = true;
    if (!formData.phone || !/^[\d+\-\s()]{6,}$/.test(formData.phone)) nextErrors.phone = true;
    if (!formData.trainingChoice) nextErrors.trainingChoice = true;
    if (!photoFile) nextErrors.photo = true;
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: false }));
  };

  const handlePhotoChange = (event) => {
    setPhotoFile(event.target.files[0] || null);
    setErrors((previous) => ({ ...previous, photo: false }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      alert("Please fill all required fields correctly.");
      return;
    }

    setStatus("sending");
    const reader = new FileReader();
    reader.readAsDataURL(photoFile);
    reader.onload = async (loadEvent) => {
      try {
        const imageBase64Reduce = await optimizeBase64(loadEvent.target.result);
        await emailjs.send(
          "service_822j3sh",
          "template_q51lhge",
          {
            lastName: formData.lastName,
            firstName: formData.firstName,
            dob: formData.dob,
            height: formData.height,
            weight: formData.weight,
            position: formData.position,
            foot: formData.foot,
            currentClub: formData.currentClub,
            email: formData.email,
            phone: formData.phone,
            trainingChoice: formData.trainingChoice,
            message: formData.message,
            image_base64: imageBase64Reduce,
          },
          "i6ieZgSizH-DsUDx9"
        );
        setStatus("complete");
        alert(text.success);
      } catch (error) {
        console.error("Failed to send registration request.", error);
        setStatus("idle");
        alert("Oops! Something went wrong. Please try again.");
      }
    };
    reader.onerror = () => {
      setStatus("idle");
      alert("Oops! Something went wrong. Please try again.");
    };
  };

  const inputClass = (name) => errors[name] ? "input-error" : "";
  const field = (name, label, input, required = true) => (
    <label className="field" key={name} htmlFor={`registration-${name}`}>
      <span className={required ? "required" : ""}>{label}</span>
      {React.cloneElement(input, { id: `registration-${name}`, name, className: inputClass(name), ...(required ? { required: true } : {}) })}
    </label>
  );

  if (status === "complete") return <section className="registration-success"><span className="success-check" aria-hidden="true">✓</span><p className="section-kicker">BFA · BRUSSELS</p><h2>{text.success}</h2></section>;

  return (
    <div className="registration-page">
      <header className="page-heading"><p className="section-kicker"><span />BELGIUM FOOTBALL ACADEMY</p><h2>{text.title}</h2><p>{text.intro}</p></header>
      <form onSubmit={handleSubmit} className="formFields" noValidate>
        <section className="form-section"><div className="form-section-heading"><span>01</span><h3>{text.personal}</h3></div><div className="form-grid">
          {field("lastName", text.playerLast, <input type="text" value={formData.lastName} onChange={handleChange} />)}
          {field("firstName", text.playerFirst, <input type="text" value={formData.firstName} onChange={handleChange} />)}
          {field("dob", text.dob, <input type="date" value={formData.dob} onChange={handleChange} />)}
          {field("height", text.height, <input type="number" min="1" value={formData.height} onChange={handleChange} />)}
          {field("weight", text.weight, <input type="number" min="1" value={formData.weight} onChange={handleChange} />)}
        </div></section>
        <section className="form-section"><div className="form-section-heading"><span>02</span><h3>{text.football}</h3></div><div className="form-grid">
          {field("position", text.position, <select value={formData.position} onChange={handleChange}>{text.positionOptions.map((option, index) => <option key={option} value={index === 0 ? "" : ["", "Gréviste", "Milieu de terrain", "Gardienne"][index]}>{option}</option>)}</select>)}
          {field("foot", text.foot, <select value={formData.foot} onChange={handleChange}>{text.footOptions.map((option, index) => <option key={option} value={index === 0 ? "" : ["", "Gauche", "droit"][index]}>{option}</option>)}</select>)}
          {field("currentClub", text.club, <input type="text" value={formData.currentClub} onChange={handleChange} />)}
          {field("trainingChoice", text.days, <select value={formData.trainingChoice} onChange={handleChange}>{text.dayOptions.map((option, index) => <option key={option} value={index === 0 ? "" : ["", "Dimanche", "Individuel", "Dimanche and Individuel"][index]}>{option}</option>)}</select>)}
        </div></section>
        <section className="form-section"><div className="form-section-heading"><span>03</span><h3>{text.contact}</h3></div><div className="form-grid">
          {field("email", text.email, <input type="email" value={formData.email} onChange={handleChange} />)}
          {field("phone", text.phone, <input type="tel" value={formData.phone} onChange={handleChange} />)}
          {field("photo", text.photo, <input type="file" accept="image/*" onChange={handlePhotoChange} />)}
          <p className="upload-hint">{text.photoHint}</p>
          <label className="field field-wide" htmlFor="registration-message"><span>{text.message}</span><textarea id="registration-message" name="message" value={formData.message} onChange={handleChange} rows="4" placeholder={text.messageHint} /></label>
        </div></section>
        <div className="form-submit-row"><p>{text.required}</p><button type="submit" className="submit" disabled={status === "sending"}>{status === "sending" ? text.sending : text.submit}<span aria-hidden="true">↗</span></button></div>
      </form>
    </div>
  );
}

export default Registration;
