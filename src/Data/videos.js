/**
 * Central video catalog for Future Foundation School & College.
 * Single source of truth for:
 * - /videos listing page
 * - /videos/<slug> dedicated watch pages
 * - VideoObject & ItemList JSON-LD structured data
 * - sitemap.xml & video-sitemap.xml generation
 *
 * STRICT DATA POLICY:
 * Never invent video titles, upload dates, descriptions, durations, or YouTube IDs.
 * Only add verified videos from https://www.youtube.com/@FutureFoundationSchool
 * or official MP4 files provided by the school.
 *
 * TODO(SEO): needs data from school — populate real YouTube video entries below.
 */

export const videos = [
  // TODO(SEO): needs data from school — replace with real videos from https://www.youtube.com/@FutureFoundationSchool
  /*
  {
    slug: "annual-sports-day-2026",
    title: "Annual Sports Day 2026 | Future Foundation School", // 50-60 chars
    description:
      "Watch students compete in track races, relay events, and team sports during the Future Foundation School Annual Sports Day across our Pakistan campuses.", // 150-160 chars
    youtubeId: "REPLACE_WITH_REAL_YOUTUBE_ID", // preferred: 11-char YouTube ID (or use videoFile: "/website-assets/example.mp4")
    thumbnail: "/website-assets/videos/annual-sports-day-2026.webp", // 1280x720 WebP
    thumbnailFallback: "/website-assets/videos/annual-sports-day-2026.jpg", // 1280x720 JPG fallback
    uploadDate: "2026-11-20T10:00:00+05:00", // ISO 8601 with timezone
    duration: "PT3M25S", // ISO 8601 duration
    category: "Events", // "Events" | "Academics" | "Activities" | "Campus Tour"
    relatedPage: "/physical-development", // existing related route
  },
  */
];

export function getVideoBySlug(slug) {
  return videos.find((v) => v.slug === slug) || null;
}

export function getRelatedVideos(currentSlug, limit = 3) {
  return videos.filter((v) => v.slug !== currentSlug).slice(0, limit);
}

export function getVideoByRelatedPage(pagePath) {
  return videos.find((v) => v.relatedPage === pagePath) || null;
}

export function isoDurationToSeconds(isoDuration) {
  if (!isoDuration || typeof isoDuration !== "string") return 0;
  const match = isoDuration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i);
  if (!match) return 0;
  const hours = parseInt(match[1] || "0", 10);
  const minutes = parseInt(match[2] || "0", 10);
  const seconds = parseInt(match[3] || "0", 10);
  return hours * 3600 + minutes * 60 + seconds;
}
