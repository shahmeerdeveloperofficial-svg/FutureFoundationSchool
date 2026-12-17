import React, { useEffect } from "react";
import "./Hero.css";

export const HeroSection = () => {

  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div className="hero_fac_bg">
        <div className="lms_overlay"></div>
        <div className="lms_hero_content">
          <h1 className="lms_hero_title">Contact Future Foundation School &amp; College Head Office</h1>
          <p className="lms_heo_desp">
            Contact <span className="lms-hero-breadcrumb-icon">&gt;</span> FFS
          </p>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
