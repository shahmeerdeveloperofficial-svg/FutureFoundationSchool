import React, { useState } from "react";
import { Link } from "react-router";
import "./Bring.css";
import FeaturesLab from "../../../assets/images/banners/features_hero.webp";
import { FaPlay, FaVideo } from "react-icons/fa";
import { useCampusVideoConfig } from "../../../utils/useCampusVideoConfig";
import { ManageVideoModal, VideoPlayerModal } from "../../VideoSuite/VideoModals";

export const BringSection = () => {
  const [videoConfig, setVideoConfig] = useCampusVideoConfig();
  const [playerOpen, setPlayerOpen] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);

  return (
    <section className="container-fluid bg-bring-fc-color">
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6">
            <span className="fac_bring_eyebrow">
              Hands-On Discovery &amp; Innovation
            </span>
            <h2 className="fac_bring_title">
              Well-Equipped Laboratories &amp; Creative Learning Spaces
            </h2>
            <p className="fac_bring_desc">
              At Future Foundation School &amp; College, purpose-built science labs, AI &amp; robotics studios, smart classrooms, and well-stocked libraries transform theoretical concepts into practical understanding. Every facility is thoughtfully designed to inspire curiosity, teamwork, and academic excellence.
            </p>
            <div className="fac_bring_actions">
              <button
                type="button"
                className="fac_bring_primary_btn"
                onClick={() => setPlayerOpen(true)}
              >
                <FaPlay aria-hidden="true" style={{ fontSize: "0.85rem" }} />
                <span>Watch Campus Video</span>
              </button>
              <Link to="/videos/our-school" className="fac_bring_secondary_btn">
                <FaVideo aria-hidden="true" />
                <span>All School Videos</span>
              </Link>
            </div>
          </div>

          <div className="col-lg-6 d-flex justify-content-center">
            <div
              className="wave-container"
              role="button"
              tabIndex={0}
              aria-label="Play Future Foundation School campus facilities video"
              onClick={() => setPlayerOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setPlayerOpen(true);
                }
              }}
            >
              <img
                src={FeaturesLab}
                alt="Future Foundation School modern STEAM laboratory and smart classroom"
                width="1280"
                height="800"
                className="wave-image"
                loading="lazy"
                decoding="async"
              />
              <div className="wave-container-scrim" />
              <button
                type="button"
                className="play-button"
                aria-label="Play campus facilities video"
                onClick={(e) => {
                  e.stopPropagation();
                  setPlayerOpen(true);
                }}
              >
                <div className="wave wave1" />
                <div className="wave wave2" />
                <div className="wave wave3" />
                <div className="play-icon">
                  <FaPlay style={{ color: "#061D52", fontSize: "1.45rem", marginLeft: "4px" }} aria-hidden="true" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <VideoPlayerModal
        isOpen={playerOpen}
        onClose={() => setPlayerOpen(false)}
        config={videoConfig}
        onOpenManager={() => setManagerOpen(true)}
      />

      <ManageVideoModal
        isOpen={managerOpen}
        onClose={() => setManagerOpen(false)}
        config={videoConfig}
        onSaved={(updated) => setVideoConfig(updated)}
      />
    </section>
  );
};
