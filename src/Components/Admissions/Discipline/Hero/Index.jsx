import React, { useEffect } from "react";
import "./Hero.css";

export const HeroSection = () => {

  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div className="discipline_hero_bg">
        <div className="lms_overlay"></div>
        <div className="lms_hero_content">
          <h1 className="lms_hero_title">Student Discipline Policies &amp; Approved Dress Code Regulations</h1>
          <p className="lms_heo_desp">
            Home <span className="lms-hero-breadcrumb-icon">&gt;</span> Admissions
          </p>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
