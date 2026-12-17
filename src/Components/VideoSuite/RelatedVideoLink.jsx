import React from "react";
import { Link } from "react-router";
import { getVideoByRelatedPage } from "../../Data/videos";

export const RelatedVideoLink = ({ pagePath }) => {
  const video = getVideoByRelatedPage(pagePath);
  if (!video) return null;

  const cleanTitle = video.title.replace(/\s*\|\s*Future Foundation School.*$/i, "");

  return (
    <p className="mt-3 mb-0 fw-semibold">
      Watch video:{" "}
      <Link to={`/videos/${video.slug}`} style={{ color: "#0B43BD", textDecoration: "underline" }}>
        {cleanTitle}
      </Link>
    </p>
  );
};
