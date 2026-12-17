import React, { useState } from "react";
import { Link } from "react-router";
import { FaPlay, FaCog, FaExternalLinkAlt, FaVideo } from "react-icons/fa";
import SchoolBuildingImg from "../../../assets/images/history_school.webp";
import { useCampusVideoConfig } from "../../../utils/useCampusVideoConfig";
import { ManageVideoModal, VideoPlayerModal } from "../../VideoSuite/VideoModals";
import { videos } from "../../../Data/videos";
import { VideoCard } from "../../VideoSuite/VideoCard";
import "./CampusVideo.css";

export const CampusVideoSection = () => {
  const [videoConfig, setVideoConfig] = useCampusVideoConfig();
  const [playerOpen, setPlayerOpen] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);

  const bannerPoster = videoConfig.posterUrl || SchoolBuildingImg;
  const featuredVideos = videos.slice(0, 6);

  return (
    <>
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

          <div className="mt-4">
            <Link
              to="/videos"
              className="btn fw-bold px-4 py-2 rounded-pill d-inline-flex align-items-center gap-2"
              style={{
                background: "linear-gradient(135deg, #F8D15E 0%, #D4AF37 100%)",
                color: "#061D52",
                border: "none",
                boxShadow: "0 6px 20px rgba(0, 0, 0, 0.35)",
              }}
            >
              <FaVideo aria-hidden="true" />
              <span>View All Videos</span>
            </Link>
          </div>
        </div>

        <div className="ffs_video_toolbar">
          <Link to="/videos" className="ffs_video_tool_pill">
            <span>View All Videos</span>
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

      {featuredVideos.length > 0 && (
        <section
          className="container-fluid py-5"
          style={{ background: "linear-gradient(180deg, #F8FAFC 0%, #EAF2FD 100%)" }}
          aria-label="Featured School Videos"
        >
          <div className="container">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
              <div>
                <h2 className="h3 fw-bold mb-1" style={{ color: "#061D52", fontFamily: "'Montserrat', sans-serif" }}>
                  School Event &amp; Activity Videos
                </h2>
                <p className="mb-0" style={{ color: "#475569" }}>
                  Watch highlights from our campuses, sports events, and academic programs.
                </p>
              </div>
              <Link
                to="/videos"
                className="btn fw-bold px-4 py-2 rounded-pill"
                style={{ backgroundColor: "#061D52", color: "#F8D15E" }}
              >
                View All Videos
              </Link>
            </div>
            <div className="row g-4">
              {featuredVideos.map((video) => (
                <div className="col-md-6 col-lg-4" key={video.slug}>
                  <VideoCard video={video} headingTag="h3" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
