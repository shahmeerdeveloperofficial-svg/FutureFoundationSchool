import React from "react";
import "./Hero.css";

export const HeroSection = () => {
  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div className="hero_admissionNow_clean_bg">
        <div className="lms_overlay"></div>
        <div className="lms_hero_content admission_hero_content_clean">
          <span className="admission_hero_badge">
            Admissions Open 2026–2027 &bull; Staff Careers Open
          </span>
          <h1 className="admission_hero_title_clean">
            Future Foundation School &amp; College
          </h1>
          <p className="admission_hero_sub_clean">
            Play Group to F.Sc. &bull; Online Admission &amp; Staff Application Portal
          </p>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
