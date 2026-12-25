import { useContent } from "./Content";
import { useMyLang } from "./Lang";
import "./notice.css";



function Notice() {
    const { updateContent } = useContent();
    const { myCurrentLang } = useMyLang();

    const registration = {
        Fr: { label: "Inscriptions ouvertes", cta: "Session 2026–2027 · Découvrir" },
        Nl: { label: "Inschrijvingen geopend", cta: "Seizoen 2026–2027 · Ontdek" },
        En: { label: "Registration is open", cta: "2026–2027 season · Find out more" },
    }[myCurrentLang];

    function handleNoticeClick() {
        updateContent("Registration");
    }

    return (
        <div className="flashing-banner">
            <button
                type="button"
                className="notice-link"
                onClick={handleNoticeClick}
            >
                <span className="notice-status"><i />{registration.label}</span>
                <span className="notice-cta">{registration.cta}<b aria-hidden="true">↗</b></span>
            </button>
        </div>
    );
}

export default Notice;
