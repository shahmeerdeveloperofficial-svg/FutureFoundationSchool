import { Link } from "react-router";
import "./AnnouncementBanner.css";

export const AnnouncementBanner = () => {
  const announcements = [
    { text: "Admissions Open 2026–2027", pill: true, to: "/admissionnow" },
    { text: "Future Foundation School & College", strong: true },
    { text: "Play Group to F.Sc.", highlight: true },
    { text: "Staff & Faculty Hiring Open — Apply Online!", pillLight: true, to: "/careers" },
  ];

  const renderGroup = (key) => (
    <div className="announcement_group" key={key} aria-hidden={key !== "primary"}>
      {announcements.map((item, idx) => {
        const cls = item.pill
          ? "announcement_text announcement_pill_navy"
          : item.pillLight
          ? "announcement_text announcement_pill_crimson"
          : item.highlight
          ? "announcement_text announcement_text_red"
          : item.strong
          ? "announcement_text announcement_text_blue announcement_text_bold"
          : "announcement_text announcement_text_blue";

        return (
          <div className="announcement_item" key={idx}>
            {item.to ? (
              <Link to={item.to} className={`${cls} announcement_link`}>
                {item.text}
              </Link>
            ) : (
              <span className={cls}>
                {item.strong ? <strong>{item.text}</strong> : item.text}
              </span>
            )}
            <span className="announcement_separator" aria-hidden="true">
              &#9670;
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="announcement_banner" role="region" aria-label="Announcements">
      <div className="announcement_marquee">
        {renderGroup("primary")}
        {renderGroup("dup1")}
        {renderGroup("dup2")}
        {renderGroup("dup3")}
      </div>
    </div>
  );
};
