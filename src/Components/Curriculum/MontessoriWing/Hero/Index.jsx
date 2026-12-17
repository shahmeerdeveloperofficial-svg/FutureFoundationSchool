import React, { useEffect } from "react";
import "./Hero.css";

export const HeroSection = () => {

  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div className="hero_mon_bg">
        <div className="lms_overlay"></div>
        <div className="lms_hero_content" data-aos="fade-up">
          <h1 className="lms_hero_title">Montessori Wing: Early Childhood Education &amp; Foundational Learning</h1>
          <p className="lms_heo_desp">
            Home <span className="lms-hero-breadcrumb-icon">&#9660;</span> Curriculum
          </p>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
