import React, { useState } from "react";
import { Link } from "react-router";
import { FaPlay, FaCog, FaExternalLinkAlt } from "react-icons/fa";
import SchoolBuildingImg from "../../../assets/images/history_school.webp";
import { useCampusVideoConfig } from "../../../utils/useCampusVideoConfig";
import { ManageVideoModal, VideoPlayerModal } from "../../VideoSuite/VideoModals";
import "./CampusVideo.css";

export const CampusVideoSection = () => {
  const [videoConfig, setVideoConfig] = useCampusVideoConfig();
  const [playerOpen, setPlayerOpen] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);

  const bannerPoster = videoConfig.posterUrl || SchoolBuildingImg;

  return (
    <section
      className="ffs_video_showcase"
      aria-label={videoConfig.title || "Campus Video Spotlight"}
    >
      <img
        src={bannerPoster}
        alt="Future Foundation School & College Head Office Campus"
        width="1280"
        height="720"
        className="ffs_video_bg_img"
        loading="lazy"
        decoding="async"
      />
      <div className="ffs_video_overlay" aria-hidden="true" />

      <div className="ffs_video_inner">
        {videoConfig.badge && (
          <span className="ffs_video_badge">{videoConfig.badge}</span>
        )}
        <h2 className="ffs_video_heading">
          {videoConfig.title}
        </h2>
        <p className="ffs_video_subtitle">
          {videoConfig.subtitle}
        </p>

        <button
          type="button"
          className="ffs_video_play_btn"
          aria-label="Play featured school video"
          onClick={() => setPlayerOpen(true)}
        >
          <FaPlay style={{ fontSize: "1.55rem", marginLeft: "4px" }} aria-hidden="true" />
        </button>
      </div>

      <div className="ffs_video_toolbar">
        <Link to="/videos/our-school" className="ffs_video_tool_pill">
          <span>{videoConfig.ctaLabel || "Open Full Video Page"}</span>
          <FaExternalLinkAlt aria-hidden="true" style={{ fontSize: "0.72rem" }} />
        </Link>
        <button
          type="button"
          className="ffs_video_tool_pill"
          onClick={() => setManagerOpen(true)}
          title="Change featured video anytime"
        >
          <FaCog aria-hidden="true" />
          <span>Change Video</span>
        </button>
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
