import React, { useState } from "react";
import { Link, useParams } from "react-router";
import { Layout } from "../layout/Index";
import DreamVideo from "../assets/video/DREAM.mp4";
import VideoThumb from "../assets/images/gallery/ffs_gallery_01.webp";
import {
  FaGraduationCap,
  FaSchool,
  FaRobot,
  FaWhatsapp,
  FaCog,
  FaBriefcase,
  FaPlay,
  FaCalendarAlt,
  FaArrowRight,
} from "react-icons/fa";
import { useCampusVideoConfig } from "../utils/useCampusVideoConfig";
import { parseVideoSource } from "../utils/videoConfig";
import { ManageVideoModal } from "../Components/VideoSuite/VideoModals";
import { getRelatedVideos, getVideoBySlug } from "../Data/videos";
import { VideoCard } from "../Components/VideoSuite/VideoCard";

const RELATED_LABELS = {
  "/physical-development": "Learn more about our sports and physical development",
  "/intellectual-development": "Explore our Talent Hunt and intellectual development program",
  "/outdoor-educational-trips": "Explore our outdoor educational trips and student excursions",
  "/steam": "Explore our STEAM education and model exhibitions",
  "/ai-robotics": "Learn more about our AI & Robotics curriculum",
  "/montessori-wing": "Explore our Montessori Wing for early childhood learning",
  "/quran-o-seerat": "Learn more about our Qur'an & Seerat curriculum",
  "/facilities": "Explore our campus facilities and learning environment",
  "/our-campuses": "Find Future Foundation School campuses near you",
};

const LiteYouTubePlayer = ({ youtubeId, title, thumbnail, thumbnailFallback }) => {
  const [activated, setActivated] = useState(false);

  if (activated) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        style={{ width: "100%", height: "100%", border: 0 }}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActivated(true)}
      aria-label={`Play video: ${title}`}
      className="border-0 p-0 position-relative w-100 h-100 bg-dark"
      style={{ cursor: "pointer", display: "block" }}
    >
      <picture>
        {thumbnail && <source srcSet={thumbnail} type="image/webp" />}
        <img
          src={thumbnailFallback || thumbnail}
          alt={title}
          width="1280"
          height="720"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </picture>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(6, 29, 82, 0.28)",
        }}
      >
        <span
          style={{
            width: "76px",
            height: "76px",
            borderRadius: "50%",
            background: "rgba(248, 209, 94, 0.96)",
            color: "#061D52",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 28px rgba(0, 0, 0, 0.45)",
          }}
        >
          <FaPlay style={{ fontSize: "1.55rem", marginLeft: "4px" }} />
        </span>
      </span>
    </button>
  );
};

const DataDrivenWatchView = ({ video }) => {
  const cleanTitle = video.title.replace(/\s*\|\s*Future Foundation School.*$/i, "");
  const relatedVideos = getRelatedVideos(video.slug, 3);
  const formattedDate = video.uploadDate
    ? new Date(video.uploadDate).toLocaleDateString("en-PK", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
  const relatedLabel =
    RELATED_LABELS[video.relatedPage] || "Explore related school program";

  return (
    <Layout>
      <main
        className="container-fluid p-0"
        style={{
          backgroundColor: "#061D52",
          color: "#ffffff",
          minHeight: "100vh",
          paddingTop: "108px",
          paddingBottom: "64px",
        }}
      >
        <div className="container">
          {/* Visible Breadcrumb: Home > Videos > Video title */}
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0" style={{ background: "transparent", fontSize: "0.92rem" }}>
              <li className="breadcrumb-item">
                <Link to="/" style={{ color: "#F8D15E", textDecoration: "none" }}>
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/videos" style={{ color: "#F8D15E", textDecoration: "none" }}>
                  Videos
                </Link>
              </li>
              <li className="breadcrumb-item active text-white" aria-current="page">
                {cleanTitle}
              </li>
            </ol>
          </nav>

          {/* Primary Content: Video Player Above the Fold */}
          <section aria-label={cleanTitle}>
            <div
              className="ratio ratio-16x9 mb-4 shadow-lg"
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                backgroundColor: "#030E29",
                border: "2px solid #D4AF37",
              }}
            >
              {video.youtubeId ? (
                <LiteYouTubePlayer
                  youtubeId={video.youtubeId}
                  title={video.title}
                  thumbnail={video.thumbnail}
                  thumbnailFallback={video.thumbnailFallback}
                />
              ) : (
                <video
                  controls
                  preload="none"
                  playsInline
                  poster={video.thumbnailFallback || video.thumbnail}
                  width="1280"
                  height="720"
                  aria-label={video.title}
                  style={{ width: "100%", height: "100%", objectFit: "contain", backgroundColor: "#000" }}
                >
                  <source src={video.videoFile} type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              )}
            </div>

            <div className="p-4 rounded-4 mb-5" style={{ backgroundColor: "#0A256B", border: "1px solid rgba(248, 209, 94, 0.25)" }}>
              {video.category && (
                <span
                  className="badge rounded-pill px-3 py-2 mb-2"
                  style={{ backgroundColor: "#0B43BD", color: "#F8D15E", fontSize: "0.8rem" }}
                >
                  {video.category}
                </span>
              )}
              <h1 className="h2 fw-bold text-white mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                {cleanTitle}
              </h1>
              <p className="mb-3" style={{ color: "#E0ECFF", fontSize: "1.03rem", lineHeight: 1.7 }}>
                {video.description}
              </p>
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-2 border-top border-secondary">
                {formattedDate && (
                  <span className="small d-inline-flex align-items-center gap-2" style={{ color: "#CBD5E1" }}>
                    <FaCalendarAlt aria-hidden="true" style={{ color: "#F8D15E" }} />
                    Published: <time dateTime={video.uploadDate}>{formattedDate}</time>
                  </span>
                )}
                {video.relatedPage && (
                  <Link
                    to={video.relatedPage}
                    className="btn btn-warning fw-bold px-4 py-2 rounded-pill d-inline-flex align-items-center gap-2"
                    style={{ backgroundColor: "#F8D15E", color: "#061D52", border: "none" }}
                  >
                    <span>{relatedLabel}</span>
                    <FaArrowRight aria-hidden="true" style={{ fontSize: "0.82rem" }} />
                  </Link>
                )}
              </div>
            </div>
          </section>

          {/* More Videos Section: 3 other videos from src/Data/videos.js */}
          {relatedVideos.length > 0 && (
            <section className="pt-2" aria-label="More videos">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="h4 fw-bold text-white mb-0">More Videos</h2>
                <Link to="/videos" className="text-decoration-none fw-semibold" style={{ color: "#F8D15E" }}>
                  View All Videos &rarr;
                </Link>
              </div>
              <div className="row g-4">
                {relatedVideos.map((item) => (
                  <div className="col-md-4" key={item.slug}>
                    <VideoCard video={item} headingTag="h3" />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </Layout>
  );
};

export const VideoWatch = () => {
  const { slug } = useParams();
  const matchedVideo = slug ? getVideoBySlug(slug) : null;

  const [videoConfig, setVideoConfig] = useCampusVideoConfig();
  const [managerOpen, setManagerOpen] = useState(false);

  if (slug && matchedVideo) {
    return <DataDrivenWatchView video={matchedVideo} />;
  }

  if (slug && !matchedVideo) {
    return (
      <Layout>
        <main className="container-fluid py-5 text-center" style={{ backgroundColor: "#061D52", color: "#ffffff", minHeight: "75vh", paddingTop: "140px" }}>
          <div className="container py-5">
            <h1 className="h2 fw-bold mb-3">Video Not Found</h1>
            <p className="mb-4" style={{ color: "#D6E4FF" }}>
              The requested video page is not available. Browse all published school videos below.
            </p>
            <Link to="/videos" className="btn btn-warning fw-bold px-4 py-2 rounded-pill">
              View All School Videos
            </Link>
          </div>
        </main>
      </Layout>
    );
  }

  const parsed = parseVideoSource(videoConfig.videoUrl, DreamVideo);
  const poster = videoConfig.posterUrl || VideoThumb;

  return (
    <Layout>
      <main className="container-fluid p-0" style={{ backgroundColor: "#061D52", color: "#ffffff", minHeight: "100vh", paddingTop: "120px" }}>
        {/* Breadcrumb Navigation */}
        <div className="container py-3">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0" style={{ background: "transparent", fontSize: "0.95rem" }}>
              <li className="breadcrumb-item">
                <Link to="/" style={{ color: "#F8D15E", textDecoration: "none" }}>Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/videos" style={{ color: "#F8D15E", textDecoration: "none" }}>Videos</Link>
              </li>
              <li className="breadcrumb-item active text-white" aria-current="page">
                Campus Video Tour
              </li>
            </ol>
          </nav>
        </div>

        {/* Video Player Section (Primary Content) */}
        <section className="container py-4">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="text-center mb-4">
                <span className="badge px-3 py-2 mb-2" style={{ backgroundColor: "#0B43BD", color: "#F8D15E", fontSize: "0.85rem", letterSpacing: "1px", textTransform: "uppercase" }}>
                  {videoConfig.badge || "Official School Video"}
                </span>
                <h1 className="display-6 fw-bold" style={{ color: "#ffffff", fontFamily: "'RecoletaAlt', serif" }}>
                  {videoConfig.title || "Future Foundation School & College: Campus Life & Learning Environment"}
                </h1>
                <p className="lead mx-auto" style={{ maxWidth: "800px", color: "#D6E4FF", fontSize: "1.1rem" }}>
                  {videoConfig.subtitle}
                </p>
              </div>

              {/* Accessible Video Player */}
              <div className="card shadow-lg border-0 mb-4" style={{ borderRadius: "20px", overflow: "hidden", backgroundColor: "#030E29", border: "2px solid #D4AF37" }}>
                <div className="ratio ratio-16x9">
                  {parsed.kind === "iframe" ? (
                    <iframe
                      src={parsed.previewUrl || parsed.embedUrl}
                      title={videoConfig.title || "Future Foundation School & College Video"}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      key={parsed.src}
                      controls
                      playsInline
                      preload="metadata"
                      poster={poster}
                      aria-label="Future Foundation School & College Campus Life and Learning Environment Video"
                      style={{ width: "100%", height: "100%", objectFit: "contain", backgroundColor: "#000" }}
                    >
                      <source src={parsed.src} type="video/mp4" />
                      Your browser does not support the video tag. You can download the video at <a href="/website-assets/DREAM-CNumZBha.mp4" style={{ color: "#F8D15E" }}>our video link</a>.
                    </video>
                  )}
                </div>
                <div className="card-body p-4" style={{ backgroundColor: "#081E57" }}>
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div>
                      <h2 className="h5 fw-bold mb-1" style={{ color: "#F8D15E" }}>
                        Future Foundation School &amp; College – Inspiring Excellence Since 1998
                      </h2>
                      <p className="small text-white-50 mb-0">
                        Active Source: {parsed.label} &bull; Easily switchable via Self-Service Manager
                      </p>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setManagerOpen(true)}
                        className="btn btn-outline-warning fw-semibold px-3 py-2"
                        style={{ borderRadius: "30px" }}
                      >
                        <FaCog className="me-1" /> Change Video
                      </button>
                      <Link
                        to="/admissionnow"
                        className="btn btn-warning fw-bold px-4 py-2"
                        style={{ backgroundColor: "#F8D15E", color: "#061D52", borderRadius: "30px", border: "none" }}
                      >
                        Apply for Admission
                      </Link>
                      <Link
                        to="/careers"
                        className="btn btn-outline-light px-3 py-2"
                        style={{ borderRadius: "30px" }}
                      >
                        <FaBriefcase className="me-1" /> Staff Careers
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description & Overview */}
              <div className="card shadow-sm border-0 p-4 mb-5" style={{ borderRadius: "16px", backgroundColor: "#0A256B" }}>
                <h3 className="h4 fw-bold mb-3" style={{ color: "#F8D15E" }}>About This Video</h3>
                <p style={{ lineHeight: "1.8", color: "#E0ECFF" }}>
                  Future Foundation School (FFS) was established in 1998 under the leadership of Founder &amp; Chairman Rana Sohail Ahmed and Mrs. Rana Sohail Ahmed. With over 70 campuses across Pakistan, the school provides quality education from Montessori and Playgroup to Intermediate (College) level.
                </p>
                <p style={{ lineHeight: "1.8", color: "#E0ECFF" }}>
                  This video captures our vibrant school environment, featuring students engaged in interactive learning, modern educational tools, science experiments, early childhood sensorial activities in the Montessori Wing, and sports on our campus grounds.
                </p>

                <div className="row g-4 mt-2">
                  <div className="col-md-4">
                    <div className="p-3 h-100" style={{ backgroundColor: "#061D52", borderRadius: "12px", border: "1px solid rgba(248, 209, 94, 0.2)" }}>
                      <FaSchool style={{ fontSize: "1.8rem", color: "#F8D15E", marginBottom: "12px" }} />
                      <h4 className="h6 fw-bold text-white mb-2">70+ Nationwide Campuses</h4>
                      <p className="small mb-0" style={{ color: "#B8D0FF" }}>
                        Accessible, modern educational campuses spanning major cities and communities in Pakistan.
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="p-3 h-100" style={{ backgroundColor: "#061D52", borderRadius: "12px", border: "1px solid rgba(248, 209, 94, 0.2)" }}>
                      <FaRobot style={{ fontSize: "1.8rem", color: "#F8D15E", marginBottom: "12px" }} />
                      <h4 className="h6 fw-bold text-white mb-2">AI, Robotics &amp; STEAM</h4>
                      <p className="small mb-0" style={{ color: "#B8D0FF" }}>
                        Future-ready curricula blending science, technology, engineering, arts, and mathematics.
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="p-3 h-100" style={{ backgroundColor: "#061D52", borderRadius: "12px", border: "1px solid rgba(248, 209, 94, 0.2)" }}>
                      <FaGraduationCap style={{ fontSize: "1.8rem", color: "#F8D15E", marginBottom: "12px" }} />
                      <h4 className="h6 fw-bold text-white mb-2">Holistic Character Building</h4>
                      <p className="small mb-0" style={{ color: "#B8D0FF" }}>
                        Islamic values, Qur'an &amp; Seerat, Tarbiyah, and leadership personality development.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-top border-secondary text-center">
                  <p className="mb-2 text-white-50 small">
                    Have questions about admissions or campus visits?
                  </p>
                  <a
                    href="https://wa.me/923707503109"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-success fw-bold px-4 py-2"
                    style={{ borderRadius: "30px", backgroundColor: "#25D366", border: "none" }}
                  >
                    <FaWhatsapp className="me-2" /> Chat with Admissions on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ManageVideoModal
          isOpen={managerOpen}
          onClose={() => setManagerOpen(false)}
          config={videoConfig}
          onSaved={(updated) => setVideoConfig(updated)}
        />
      </main>
    </Layout>
  );
};
