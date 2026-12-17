import React, { useEffect } from "react";
import "./Hero.css";
import heroBg from "../../../../assets/images/curiculum/6.webp";

export const HeroSection = () => {

  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div
        className="hero_personality_bg"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="lms_overlay"></div>
        <div className="lms_hero_content">
          <h1 className="lms_hero_title">Student Personality Development &amp; Leadership Training</h1>
          <p className="lms_heo_desp">
            Home
            <span className="lms-hero-breadcrumb-icon">&#9660;</span> Curriculum
          </p>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
