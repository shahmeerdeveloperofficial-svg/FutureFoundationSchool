import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  FaPlayCircle,
  FaCog,
  FaDownload,
  FaUndo,
  FaCheckCircle,
  FaExternalLinkAlt,
  FaLock,
} from "react-icons/fa";
import DreamVideo from "../../assets/video/DREAM.mp4";
import DefaultPoster from "../../assets/images/history_school.webp";
import {
  DEFAULT_ADMIN_PIN,
  DEFAULT_VIDEO_CONFIG,
  parseVideoSource,
  resetVideoConfig,
  saveVideoConfig,
} from "../../utils/videoConfig";
import "./VideoModals.css";

export const VideoPlayerModal = ({ isOpen, onClose, config, onOpenManager }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeConfig = config || DEFAULT_VIDEO_CONFIG;
  const parsed = parseVideoSource(activeConfig.videoUrl, DreamVideo);
  const poster = activeConfig.posterUrl || DefaultPoster;

  return (
    <div
      className="ffs_vmodal_backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={activeConfig.title || "Campus Video Player"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ffs_vmodal_dialog">
        <div className="ffs_vmodal_header">
          <h3 className="ffs_vmodal_title">
            <FaPlayCircle aria-hidden="true" />
            <span>{activeConfig.badge || "Campus Video Spotlight"}</span>
          </h3>
          <div className="d-flex align-items-center gap-2">
            {onOpenManager && (
              <button
                type="button"
                className="ffs_btn_outline py-1 px-3"
                style={{ fontSize: "0.82rem" }}
                onClick={() => {
                  onClose();
                  onOpenManager();
                }}
              >
                <FaCog aria-hidden="true" /> Change Video
              </button>
            )}
            <button
              type="button"
              className="ffs_vmodal_close"
              onClick={onClose}
              aria-label="Close video player"
            >
              &times;
            </button>
          </div>
        </div>
        <div className="ffs_vmodal_body">
          <div className="ratio ratio-16x9 ffs_vmodal_player_wrap">
            {parsed.kind === "iframe" ? (
              <iframe
                src={parsed.embedUrl}
                title={activeConfig.title || "Future Foundation School Video"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <video
                key={parsed.src}
                controls
                autoPlay
                playsInline
                poster={poster}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              >
                <source src={parsed.src} type="video/mp4" />
                Your browser does not support HTML5 video playback.
              </video>
            )}
          </div>
          <div className="ffs_vmodal_meta">
            <div>
              <h4>{activeConfig.title}</h4>
              <p>{activeConfig.subtitle}</p>
            </div>
            <Link
              to="/videos/our-school"
              className="ffs_btn_gold"
              onClick={onClose}
            >
              <span>Watch Dedicated Page</span>
              <FaExternalLinkAlt aria-hidden="true" style={{ fontSize: "0.8rem" }} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ManageVideoModal = ({ isOpen, onClose, config, onSaved }) => {
  const [draft, setDraft] = useState(config || DEFAULT_VIDEO_CONFIG);
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(config || DEFAULT_VIDEO_CONFIG);
      setStatus(null);
      if (typeof window !== "undefined") {
        const cachedPin = window.sessionStorage.getItem("ffs_admin_unlocked");
        if (cachedPin === DEFAULT_ADMIN_PIN) {
          setPin(cachedPin);
          setUnlocked(true);
        }
      }
    }
  }, [isOpen, config]);

  if (!isOpen) return null;

  const detected = parseVideoSource(draft.videoUrl, DreamVideo);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pin.trim() === DEFAULT_ADMIN_PIN) {
      setUnlocked(true);
      setStatus(null);
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("ffs_admin_unlocked", pin.trim());
      }
    } else {
      setStatus({
        type: "error",
        text: "Incorrect Admin PIN. Use the official school admin passcode (default: FFS2026).",
      });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!draft.videoUrl.trim()) {
      setStatus({ type: "error", text: "Please enter a valid video URL (YouTube, Vimeo, Google Drive, or MP4)." });
      return;
    }

    setSaving(true);
    const result = await saveVideoConfig(draft, pin.trim() || DEFAULT_ADMIN_PIN);
    setSaving(false);

    if (result.serverError) {
      setStatus({ type: "error", text: result.serverError });
      return;
    }

    if (onSaved) onSaved(result.config);

    setStatus({
      type: "success",
      persistedToServer: result.persistedToServer,
      text: result.persistedToServer
        ? "Video updated and published live on the server for all visitors!"
        : "Video updated! Preview is active immediately in this browser. To publish globally on static hosting, click 'Download video-config.json' below and upload it to your website root folder.",
    });
  };

  const handleDownloadJson = () => {
    const clean = {
      badge: draft.badge,
      title: draft.title,
      subtitle: draft.subtitle,
      videoUrl: draft.videoUrl,
      posterUrl: draft.posterUrl || "",
      ctaLabel: draft.ctaLabel || "Open Full Video Page",
      updatedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(clean, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "video-config.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    const def = resetVideoConfig();
    setDraft(def);
    if (onSaved) onSaved(def);
    setStatus({
      type: "success",
      text: "Restored to default Future Foundation School campus video.",
    });
  };

  return (
    <div
      className="ffs_vmodal_backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Manage Campus Video"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ffs_vmodal_dialog ffs_vmodal_dialog--narrow">
        <div className="ffs_vmodal_header">
          <h3 className="ffs_vmodal_title">
            <FaCog aria-hidden="true" />
            <span>Self-Service Campus Video Manager</span>
          </h3>
          <button
            type="button"
            className="ffs_vmodal_close"
            onClick={onClose}
            aria-label="Close video manager"
          >
            &times;
          </button>
        </div>

        <div className="ffs_vmodal_body">
          {!unlocked ? (
            <form onSubmit={handleUnlock} className="ffs_vmanager_form">
              <p className="mb-1" style={{ color: "#d6e4ff", fontSize: "0.94rem" }}>
                School administrators can update the featured video anytime without developer help. Enter the Admin PIN to continue.
              </p>
              <div className="ffs_vmanager_field">
                <label htmlFor="ffs-video-pin">
                  <FaLock aria-hidden="true" className="me-1" /> Admin Passcode (Default: <code>FFS2026</code>)
                </label>
                <input
                  id="ffs-video-pin"
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter admin passcode (e.g. FFS2026)"
                  required
                />
              </div>
              {status && (
                <div className={`ffs_vmanager_status ffs_vmanager_status--${status.type}`}>
                  {status.text}
                </div>
              )}
              <div className="ffs_vmanager_actions">
                <button type="submit" className="ffs_btn_gold">
                  Unlock Video Editor
                </button>
                <button type="button" className="ffs_btn_outline" onClick={onClose}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSave} className="ffs_vmanager_form">
              <div className="ffs_vmanager_field">
                <label htmlFor="ffs-video-url">
                  Video URL (YouTube, Vimeo, Google Drive, or Direct .MP4 Link) *
                </label>
                <input
                  id="ffs-video-url"
                  type="text"
                  value={draft.videoUrl}
                  onChange={(e) => setDraft((p) => ({ ...p, videoUrl: e.target.value }))}
                  placeholder="https://www.youtube.com/watch?v=... or /website-assets/DREAM-CNumZBha.mp4"
                  required
                />
                <small style={{ color: "#93c5fd", display: "block", marginTop: "5px" }}>
                  Detected source format: <strong>{detected.label}</strong>
                </small>
              </div>

              <div>
                <span style={{ fontSize: "0.82rem", color: "#f8d15e", fontWeight: 700, display: "block", marginBottom: "6px" }}>
                  Quick Presets:
                </span>
                <div className="ffs_vmanager_presets">
                  <button
                    type="button"
                    className="ffs_vmanager_preset_btn"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        videoUrl: DEFAULT_VIDEO_CONFIG.videoUrl,
                        title: DEFAULT_VIDEO_CONFIG.title,
                        subtitle: DEFAULT_VIDEO_CONFIG.subtitle,
                      }))
                    }
                  >
                    Default Campus Reel (MP4)
                  </button>
                  <button
                    type="button"
                    className="ffs_vmanager_preset_btn"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        videoUrl: "https://www.youtube.com/@FutureFoundationSchool",
                      }))
                    }
                  >
                    Paste YouTube Link Format
                  </button>
                </div>
              </div>

              <div className="ffs_vmanager_field">
                <label htmlFor="ffs-video-badge">Section Badge</label>
                <input
                  id="ffs-video-badge"
                  type="text"
                  value={draft.badge}
                  onChange={(e) => setDraft((p) => ({ ...p, badge: e.target.value }))}
                  placeholder="Campus Video Spotlight"
                />
              </div>

              <div className="ffs_vmanager_field">
                <label htmlFor="ffs-video-title">Heading Title *</label>
                <input
                  id="ffs-video-title"
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Inspiring Excellence & Social Responsibility"
                  required
                />
              </div>

              <div className="ffs_vmanager_field">
                <label htmlFor="ffs-video-subtitle">Description / Subtitle</label>
                <textarea
                  id="ffs-video-subtitle"
                  rows={3}
                  value={draft.subtitle}
                  onChange={(e) => setDraft((p) => ({ ...p, subtitle: e.target.value }))}
                  placeholder="Short overview shown over the video banner..."
                />
              </div>

              {status && (
                <div className={`ffs_vmanager_status ffs_vmanager_status--${status.type}`}>
                  <FaCheckCircle className="me-2" aria-hidden="true" />
                  {status.text}
                </div>
              )}

              <div className="ffs_vmanager_actions">
                <button type="submit" className="ffs_btn_gold" disabled={saving}>
                  {saving ? "Saving..." : "Save & Update Video"}
                </button>
                <button
                  type="button"
                  className="ffs_btn_outline"
                  onClick={handleDownloadJson}
                >
                  <FaDownload aria-hidden="true" /> Download video-config.json
                </button>
                <button
                  type="button"
                  className="ffs_btn_outline"
                  onClick={handleReset}
                >
                  <FaUndo aria-hidden="true" /> Reset
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
