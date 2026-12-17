import React, { useState } from "react";
import { Link } from "react-router";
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
} from "react-icons/fa";
import { useCampusVideoConfig } from "../utils/useCampusVideoConfig";
import { parseVideoSource } from "../utils/videoConfig";
import { ManageVideoModal } from "../Components/VideoSuite/VideoModals";

export const VideoWatch = () => {
  const [videoConfig, setVideoConfig] = useCampusVideoConfig();
  const [managerOpen, setManagerOpen] = useState(false);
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
