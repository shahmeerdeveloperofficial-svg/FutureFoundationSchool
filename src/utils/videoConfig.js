export const DEFAULT_VIDEO_CONFIG = {
  badge: "Campus Video Spotlight",
  title: "Inspiring Excellence & Social Responsibility",
  subtitle:
    "Future Foundation School & College is committed to quality education, moral tarbiyah, and nurturing confident young leaders through modern academics and community values across 70+ campuses.",
  videoUrl: "/website-assets/DREAM-CNumZBha.mp4",
  posterUrl: "",
  ctaLabel: "Open Full Video Page",
  updatedAt: "2026-12-04T00:00:00.000Z",
};

const STORAGE_KEY = "ffs_campus_video_config_v1";
export const VIDEO_CONFIG_EVENT = "ffs-video-config-updated";
export const DEFAULT_ADMIN_PIN = "FFS2026";

export function parseVideoSource(rawUrl, bundledFallbackSrc = "") {
  const url = (rawUrl || "").trim();
  if (!url) {
    return {
      kind: "mp4",
      src: bundledFallbackSrc || DEFAULT_VIDEO_CONFIG.videoUrl,
      label: "Campus Video (MP4)",
    };
  }

  // YouTube (watch, shorts, live, youtu.be, embed)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
  );
  if (ytMatch && ytMatch[1]) {
    return {
      kind: "iframe",
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
      previewUrl: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
      label: "YouTube Video",
    };
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      kind: "iframe",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
      previewUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      label: "Vimeo Video",
    };
  }

  // Google Drive preview link
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i);
  if (driveMatch && driveMatch[1]) {
    return {
      kind: "iframe",
      embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
      previewUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
      label: "Google Drive Video",
    };
  }

  // Default direct video file (.mp4, .webm, relative path)
  const resolvedSrc =
    url === DEFAULT_VIDEO_CONFIG.videoUrl && bundledFallbackSrc
      ? bundledFallbackSrc
      : url;

  return {
    kind: "mp4",
    src: resolvedSrc,
    label: "Direct Video (MP4)",
  };
}

export function readStoredVideoConfig() {
  if (typeof window === "undefined") return DEFAULT_VIDEO_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_VIDEO_CONFIG;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_VIDEO_CONFIG, ...parsed };
  } catch {
    return DEFAULT_VIDEO_CONFIG;
  }
}

export async function fetchLatestVideoConfig() {
  const localConfig = readStoredVideoConfig();
  if (typeof window === "undefined") return localConfig;

  try {
    const res = await fetch(`/video-config.json?ts=${Date.now()}`, {
      cache: "no-store",
    });
    if (!res.ok) return localConfig;
    const serverConfig = await res.json();
    const localOverrideActive = Boolean(window.localStorage.getItem(STORAGE_KEY));

    if (!localOverrideActive) {
      return { ...DEFAULT_VIDEO_CONFIG, ...serverConfig };
    }

    const serverTime = Date.parse(serverConfig.updatedAt || "") || 0;
    const localTime = Date.parse(localConfig.updatedAt || "") || 0;
    if (serverTime > localTime) {
      return { ...DEFAULT_VIDEO_CONFIG, ...serverConfig };
    }
    return localConfig;
  } catch {
    return localConfig;
  }
}

export async function saveVideoConfig(nextConfig, passcode) {
  const clean = {
    ...DEFAULT_VIDEO_CONFIG,
    ...nextConfig,
    badge: (nextConfig.badge || DEFAULT_VIDEO_CONFIG.badge).trim(),
    title: (nextConfig.title || DEFAULT_VIDEO_CONFIG.title).trim(),
    subtitle: (nextConfig.subtitle || DEFAULT_VIDEO_CONFIG.subtitle).trim(),
    videoUrl: (nextConfig.videoUrl || DEFAULT_VIDEO_CONFIG.videoUrl).trim(),
    posterUrl: (nextConfig.posterUrl || "").trim(),
    ctaLabel: (nextConfig.ctaLabel || DEFAULT_VIDEO_CONFIG.ctaLabel).trim(),
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    window.dispatchEvent(new CustomEvent(VIDEO_CONFIG_EVENT, { detail: clean }));
  }

  let persistedToServer = false;
  let serverError = "";
  try {
    const res = await fetch("/api/update-video.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode, config: clean }),
    });
    if (res.ok) {
      const data = await res.json();
      persistedToServer = Boolean(data && data.ok);
    } else if (res.status === 403) {
      serverError = "Invalid admin passcode on server.";
    }
  } catch {
    // Static hosting without PHP endpoint — browser localStorage & downloadable JSON handle updates
  }

  return { config: clean, persistedToServer, serverError };
}

export function resetVideoConfig() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(
      new CustomEvent(VIDEO_CONFIG_EVENT, { detail: DEFAULT_VIDEO_CONFIG })
    );
  }
  return DEFAULT_VIDEO_CONFIG;
}
