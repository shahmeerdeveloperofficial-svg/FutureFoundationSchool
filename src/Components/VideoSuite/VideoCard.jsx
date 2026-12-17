import React from "react";
import { Link } from "react-router";
import { FaPlay, FaArrowRight } from "react-icons/fa";

export const VideoCard = ({ video, headingTag = "h2" }) => {
  const Heading = headingTag;
  const thumbSrc = video.thumbnail || video.thumbnailFallback;
  const displayTitle = video.title.replace(/\s*\|\s*Future Foundation School.*$/i, "");

  return (
    <article
      className="h-100 d-flex flex-column justify-content-between bg-white rounded-4 overflow-hidden"
      style={{
        border: "1px solid rgba(11, 67, 189, 0.14)",
        boxShadow: "0 10px 28px rgba(6, 29, 82, 0.07)",
      }}
    >
      <div>
        <Link
          to={`/videos/${video.slug}`}
          className="d-block position-relative overflow-hidden"
          style={{ aspectRatio: "16 / 9", backgroundColor: "#061D52" }}
        >
          <picture>
            {video.thumbnail && <source srcSet={video.thumbnail} type="image/webp" />}
            <img
              src={video.thumbnailFallback || thumbSrc}
              alt={video.title}
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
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
              background: "rgba(6, 29, 82, 0.25)",
            }}
          >
            <span
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "50%",
                background: "rgba(248, 209, 94, 0.95)",
                color: "#061D52",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
              }}
            >
              <FaPlay style={{ marginLeft: "3px" }} />
            </span>
          </span>
        </Link>

        <div className="p-4 pb-2">
          {video.category && (
            <span
              className="badge rounded-pill mb-2"
              style={{
                backgroundColor: "rgba(11, 67, 189, 0.1)",
                color: "#0B43BD",
                fontWeight: 700,
                fontSize: "0.75rem",
              }}
            >
              {video.category}
            </span>
          )}
          <Heading
            className="h5 fw-bold mb-2"
            style={{ color: "#061D52", fontFamily: "'Montserrat', sans-serif" }}
          >
            <Link
              to={`/videos/${video.slug}`}
              className="text-decoration-none"
              style={{ color: "inherit" }}
            >
              {displayTitle}
            </Link>
          </Heading>
          <p className="mb-0" style={{ color: "#475569", fontSize: "0.92rem", lineHeight: 1.55 }}>
            {video.description}
          </p>
        </div>
      </div>

      <div className="p-4 pt-3">
        <Link
          to={`/videos/${video.slug}`}
          className="btn w-100 fw-bold d-inline-flex align-items-center justify-content-center gap-2"
          style={{
            backgroundColor: "#061D52",
            color: "#ffffff",
            borderRadius: "10px",
            padding: "9px 14px",
            fontSize: "0.88rem",
          }}
        >
          <span>Watch Video</span>
          <FaArrowRight aria-hidden="true" style={{ fontSize: "0.78rem" }} />
        </Link>
      </div>
    </article>
  );
};
