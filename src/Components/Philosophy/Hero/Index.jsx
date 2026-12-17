import React, { useEffect } from "react";
import "./Hero.css";

export const HeroSection = () => {

  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div className="hero_phil_bg">
        <div className="lms_overlay"></div>
        <div className="lms_hero_content">
          <h1 className="lms_hero_title">Educational Philosophy &amp; Co-Director&apos;s Vision</h1>
          <h4 className="lms_heo_desp">Explore &gt; Co-Director Message</h4>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
