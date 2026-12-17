import React, { useEffect } from "react";
import "./Hero.css";

export const HeroSection = () => {

  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div className="hero_lms_bg">
        <div className="lms_overlay"></div>
        <div className="lms_hero_content">
          <h1 className="lms_hero_title">Smart Classrooms &amp; Digital Learning Management System (LMS)</h1>
          <p className="lms_heo_desp">
            Home <span className="lms-hero-breadcrumb-icon">&gt;</span> Technology-Enhanced Learning
          </p>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
