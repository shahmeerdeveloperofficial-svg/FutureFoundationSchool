import React, { useMemo, useState } from "react";
import { Link } from "react-router";
import { Layout } from "../layout/Index";
import { videos } from "../Data/videos";
import { VideoCard } from "../Components/VideoSuite/VideoCard";
import { FaYoutube, FaVideo } from "react-icons/fa";

const VIDEO_CATEGORIES = ["All", "Events", "Academics", "Activities", "Campus Tour"];

export const Videos = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "All") return videos;
    return videos.filter((v) => v.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <Layout>
      <main
        className="container-fluid p-0"
        style={{
          background: "linear-gradient(180deg, #F8FAFC 0%, #EAF2FD 100%)",
          minHeight: "85vh",
          paddingTop: "125px",
          paddingBottom: "72px",
        }}
      >
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0" style={{ background: "transparent", fontSize: "0.95rem" }}>
              <li className="breadcrumb-item">
                <Link to="/" style={{ color: "#0B43BD", textDecoration: "none", fontWeight: 600 }}>
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page" style={{ color: "#475569" }}>
                Videos
              </li>
            </ol>
          </nav>

          <header className="text-center mb-5">
            <span
              className="badge rounded-pill px-3 py-2 mb-3"
              style={{
                backgroundColor: "rgba(11, 67, 189, 0.1)",
                color: "#0B43BD",
                fontWeight: 700,
                letterSpacing: "0.8px",
                textTransform: "uppercase",
                fontSize: "0.8rem",
              }}
            >
              <FaVideo className="me-1" aria-hidden="true" /> Official Video Gallery
            </span>
            <h1
              className="fw-bold mb-3"
              style={{
                color: "#061D52",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "clamp(1.85rem, 4vw, 2.85rem)",
              }}
            >
              School Videos &amp; Highlights
            </h1>
            <p
              className="mx-auto mb-0"
              style={{
                maxWidth: "780px",
                color: "#334155",
                fontSize: "1.02rem",
                lineHeight: 1.7,
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              Founded in 1998 under the vision of Chairman Rana Sohail Ahmed, Future Foundation School &amp; College serves students from Montessori and Playgroup to Intermediate across 70+ campuses in Pakistan. Explore official video highlights of our classrooms, Annual Sports Day, Talent Hunt competitions, STEAM model exhibitions, Qur&apos;an &amp; Seerat assemblies, and prize distribution ceremonies celebrating academic distinction and holistic character development.
            </p>
          </header>

          {videos.length > 0 && (
            <div
              className="d-flex flex-wrap justify-content-center gap-2 mb-4"
              role="tablist"
              aria-label="Filter videos by category"
            >
              {VIDEO_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="btn rounded-pill px-3 py-2 fw-semibold"
                  style={{
                    backgroundColor: selectedCategory === cat ? "#0B43BD" : "#ffffff",
                    color: selectedCategory === cat ? "#ffffff" : "#061D52",
                    border: "1px solid rgba(11, 67, 189, 0.22)",
                    fontSize: "0.88rem",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {filteredVideos.length > 0 ? (
            <div className="row g-4">
              {filteredVideos.map((video) => (
                <div className="col-md-6 col-lg-4" key={video.slug}>
                  <VideoCard video={video} headingTag="h2" />
                </div>
              ))}
            </div>
          ) : (
            <div
              className="card border-0 rounded-4 p-4 p-md-5 text-center mx-auto"
              style={{
                maxWidth: "740px",
                backgroundColor: "#ffffff",
                border: "1px solid rgba(11, 67, 189, 0.14)",
                boxShadow: "0 12px 32px rgba(6, 29, 82, 0.08)",
              }}
            >
              {/* TODO(SEO): needs data from school in src/Data/videos.js */}
              <FaYoutube style={{ fontSize: "2.8rem", color: "#DC2626", margin: "0 auto 14px" }} aria-hidden="true" />
              <h2 className="h4 fw-bold mb-2" style={{ color: "#061D52" }}>
                Official School Videos Coming Soon
              </h2>
              <p className="mb-4" style={{ color: "#475569", lineHeight: 1.65 }}>
                Verified event and campus highlight videos from Future Foundation School &amp; College are being added here. Meanwhile, visit our official YouTube channel or explore our campus photo tour.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <a
                  href="https://www.youtube.com/@FutureFoundationSchool"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn fw-bold px-4 py-2 rounded-pill"
                  style={{ backgroundColor: "#061D52", color: "#F8D15E" }}
                >
                  Visit @FutureFoundationSchool on YouTube
                </a>
                <Link
                  to="/videos/our-school"
                  className="btn btn-outline-primary fw-semibold px-4 py-2 rounded-pill"
                >
                  Watch Campus Tour
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </Layout>
  );
};
