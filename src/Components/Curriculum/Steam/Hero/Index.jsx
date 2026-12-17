import React, { useEffect } from "react";
import "./Hero.css";

export const HeroSection = () => {

  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div className="hero_steam_bg">
        <div className="lms_overlay"></div>
        <div className="lms_hero_content" data-aos="fade-up">
          <h1 className="lms_hero_title">STEAM Education: Hands-On Science, Arts &amp; Mathematics Learning</h1>
          <p className="lms_heo_desp">
            Home <span className="lms-hero-breadcrumb-icon">&#9660;</span> Curriculum
          </p>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
