import React, { useEffect } from "react";
import "./Hero.css";

export const HeroSection = () => {

  return (
    <div className="container-fluid p-0 position-relative overflow-hidden">
      <div className="hero_chairman_bg">
        <div className="lms_overlay"></div>
        <div className="lms_hero_content">
          <h1 className="lms_hero_title">Chairman&apos;s Message: Inspiring Critical Thinkers &amp; Purposeful Futures</h1>
          <h4 className="lms_heo_desp">Explore &gt; Chairman Message</h4>
        </div>
        <div className="hero_cloud_img" />
      </div>
    </div>
  );
};
