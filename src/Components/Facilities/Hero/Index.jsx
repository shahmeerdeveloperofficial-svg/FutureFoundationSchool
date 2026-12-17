import React from "react";
import { Link } from "react-router";
import "./Hero.css";

export const HeroSection = () => {
  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div className="hero_fac_bg">
        <div className="lms_overlay"></div>
        <div className="lms_hero_content">
          <h1 className="lms_hero_title">
            Modern School Facilities &amp; Campus Learning Environment
          </h1>
          <p className="lms_heo_desp">
            <Link to="/" className="text-white text-decoration-none">Home</Link>
            <span className="lms-hero-breadcrumb-icon mx-2">&gt;</span>
            <span>Facilities</span>
          </p>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
