import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { Layout } from "../layout/Index";
import { JobApplicationForm } from "../Components/Careers/JobApplicationForm";
import {
  DEFAULT_VACANCIES,
  fetchLatestVacancies,
  resetVacanciesList,
  saveVacanciesList,
} from "../utils/jobsConfig";
import { DEFAULT_ADMIN_PIN } from "../utils/videoConfig";
import {
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
  FaCog,
  FaPlus,
  FaTrash,
  FaDownload,
  FaUndo,
} from "react-icons/fa";
import "../Components/Careers/Careers.css";

const CATEGORIES = ["All", "Teaching", "STEM", "Administration", "Support"];

export const Careers = () => {
  const [vacancies, setVacancies] = useState(DEFAULT_VACANCIES);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedRole, setSelectedRole] = useState({ title: "", category: "" });

  // HR Manager Modal state
  const [hrOpen, setHrOpen] = useState(false);
  const [hrPin, setHrPin] = useState("");
  const [hrUnlocked, setHrUnlocked] = useState(false);
  const [hrError, setHrError] = useState("");
  const [newJob, setNewJob] = useState({
    title: "",
    category: "Teaching",
    location: "Rawalpindi & Islamabad Campuses",
    type: "Full-Time",
    summary: "",
  });

  useEffect(() => {
    fetchLatestVacancies().then(setVacancies);
  }, []);

  const filteredVacancies =
    activeCategory === "All"
      ? vacancies
      : vacancies.filter((v) => v.category === activeCategory);

  const handleSelectJob = (job) => {
    setSelectedRole({ title: job.title, category: job.category });
    const el = document.getElementById("staff-application-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleUnlockHr = (e) => {
    e.preventDefault();
    if (hrPin.trim() === DEFAULT_ADMIN_PIN) {
      setHrUnlocked(true);
      setHrError("");
    } else {
      setHrError("Incorrect Admin PIN (Default: FFS2026).");
    }
  };

  const handleAddJob = (e) => {
    e.preventDefault();
    if (!newJob.title.trim()) return;
    const item = {
      id: `${newJob.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
      title: newJob.title.trim(),
      category: newJob.category,
      location: newJob.location.trim() || "All FFS Campuses",
      type: newJob.type.trim() || "Full-Time",
      summary:
        newJob.summary.trim() ||
        "Join our dedicated academic and administrative staff team.",
    };
    const next = [item, ...vacancies];
    setVacancies(saveVacanciesList(next));
    setNewJob({
      title: "",
      category: "Teaching",
      location: "Rawalpindi & Islamabad Campuses",
      type: "Full-Time",
      summary: "",
    });
  };

  const handleDeleteJob = (id) => {
    if (vacancies.length <= 1) return;
    const next = vacancies.filter((j) => j.id !== id);
    setVacancies(saveVacanciesList(next));
  };

  const handleDownloadJobsJson = () => {
    const blob = new Blob(
      [
        JSON.stringify(
          { updatedAt: new Date().toISOString(), vacancies },
          null,
          2
        ),
      ],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jobs-config.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      {/* Hero Banner */}
      <div className="container-fluid p-0 position-relative overflow-hidden">
        <div className="hero_careers_bg">
          <div className="lms_overlay" />
          <div className="lms_hero_content">
            <span className="careers_eyebrow_badge">
              Staff &amp; Faculty Recruitment 2026–2027
            </span>
            <h1 className="lms_hero_title">
              Careers &amp; Teaching Opportunities at Future Foundation School
            </h1>
            <p className="lms_heo_desp">
              <Link to="/" className="text-white text-decoration-none">Home</Link>
              <span className="lms-hero-breadcrumb-icon mx-2">&gt;</span>
              <span>Careers</span>
            </p>
          </div>
          <div className="hero_cloud_img" />
        </div>
      </div>

      {/* Main Open Positions + Dynamic Application Form */}
      <section className="careers_section">
        <div className="container">
          <div className="careers_vacancies_header">
            <div>
              <h2 className="careers_section_title">
                Open Teaching &amp; <span>Staff Positions</span>
              </h2>
              <p className="careers_section_sub">
                Select any role below to pre-fill your application, or choose &ldquo;Other / Custom Role&rdquo; in the form to apply for any campus department across Pakistan.
              </p>
            </div>
            <button
              type="button"
              className="staff_hr_pill_btn"
              onClick={() => setHrOpen(true)}
            >
              <FaCog aria-hidden="true" />
              <span>Manage Job Openings</span>
            </button>
          </div>

          <div className="careers_filter_pills" role="tablist" aria-label="Filter job categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`careers_filter_pill ${activeCategory === cat ? "is-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat === "All" ? "All Positions" : cat}
              </button>
            ))}
          </div>

          <div className="row g-4 mb-5">
            {filteredVacancies.map((job) => (
              <div className="col-md-6 col-lg-3" key={job.id}>
                <article
                  className={`careers_job_card ${
                    selectedRole.title === job.title ? "is-selected" : ""
                  }`}
                >
                  <div>
                    <span className="careers_job_cat">{job.category}</span>
                    <h3 className="careers_job_title">{job.title}</h3>
                    <div className="careers_job_meta">
                      <span>
                        <FaMapMarkerAlt className="me-1" aria-hidden="true" />
                        {job.location}
                      </span>
                      <span>
                        <FaClock className="me-1" aria-hidden="true" />
                        {job.type}
                      </span>
                    </div>
                    <p className="careers_job_summary">{job.summary}</p>
                  </div>
                  <button
                    type="button"
                    className="careers_apply_card_btn"
                    onClick={() => handleSelectJob(job)}
                  >
                    <span>Apply Now</span>
                    <FaArrowRight aria-hidden="true" style={{ fontSize: "0.8rem" }} />
                  </button>
                </article>
              </div>
            ))}
          </div>

          <JobApplicationForm
            vacancies={vacancies}
            preselectedPosition={selectedRole.title}
            preselectedCategory={selectedRole.category}
          />
        </div>
      </section>

      {/* HR Manage Job Openings Modal */}
      {hrOpen && (
        <div
          className="ffs_vmodal_backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Manage Open Positions"
          onClick={(e) => {
            if (e.target === e.currentTarget) setHrOpen(false);
          }}
        >
          <div className="ffs_vmodal_dialog ffs_vmodal_dialog--narrow">
            <div className="ffs_vmodal_header">
              <h3 className="ffs_vmodal_title">
                <FaCog aria-hidden="true" />
                <span>HR Vacancy Manager</span>
              </h3>
              <button
                type="button"
                className="ffs_vmodal_close"
                onClick={() => setHrOpen(false)}
                aria-label="Close vacancy manager"
              >
                &times;
              </button>
            </div>
            <div className="ffs_vmodal_body">
              {!hrUnlocked ? (
                <form onSubmit={handleUnlockHr} className="ffs_vmanager_form">
                  <p className="mb-1" style={{ color: "#d6e4ff", fontSize: "0.94rem" }}>
                    Enter Admin PIN to add, edit, or remove open staff positions (Default: <code>FFS2026</code>).
                  </p>
                  <div className="ffs_vmanager_field">
                    <label htmlFor="hr-pin-input">Admin Passcode</label>
                    <input
                      id="hr-pin-input"
                      type="password"
                      value={hrPin}
                      onChange={(e) => setHrPin(e.target.value)}
                      placeholder="Enter Admin PIN"
                      required
                    />
                  </div>
                  {hrError && (
                    <div className="ffs_vmanager_status ffs_vmanager_status--error">
                      {hrError}
                    </div>
                  )}
                  <div className="ffs_vmanager_actions">
                    <button type="submit" className="ffs_btn_gold">
                      Unlock HR Panel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="ffs_vmanager_form">
                  <form onSubmit={handleAddJob} className="ffs_vmanager_form">
                    <div className="ffs_vmanager_field">
                      <label htmlFor="new-job-title">New Vacancy Title *</label>
                      <input
                        id="new-job-title"
                        type="text"
                        value={newJob.title}
                        onChange={(e) =>
                          setNewJob((p) => ({ ...p, title: e.target.value }))
                        }
                        placeholder="e.g. Biology Lecturer (F.Sc.)"
                        required
                      />
                    </div>
                    <div className="row g-2">
                      <div className="col-6 ffs_vmanager_field">
                        <label htmlFor="new-job-cat">Category</label>
                        <select
                          id="new-job-cat"
                          className="staff_select"
                          value={newJob.category}
                          onChange={(e) =>
                            setNewJob((p) => ({ ...p, category: e.target.value }))
                          }
                        >
                          <option value="Teaching">Teaching</option>
                          <option value="STEM">STEM</option>
                          <option value="Administration">Administration</option>
                          <option value="Support">Support</option>
                        </select>
                      </div>
                      <div className="col-6 ffs_vmanager_field">
                        <label htmlFor="new-job-loc">Campus / City</label>
                        <input
                          id="new-job-loc"
                          type="text"
                          value={newJob.location}
                          onChange={(e) =>
                            setNewJob((p) => ({ ...p, location: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                    <div className="ffs_vmanager_field">
                      <label htmlFor="new-job-desc">Short Description</label>
                      <input
                        id="new-job-desc"
                        type="text"
                        value={newJob.summary}
                        onChange={(e) =>
                          setNewJob((p) => ({ ...p, summary: e.target.value }))
                        }
                        placeholder="Key requirements or wing details..."
                      />
                    </div>
                    <button type="submit" className="ffs_btn_gold">
                      <FaPlus aria-hidden="true" /> Add Vacancy
                    </button>
                  </form>

                  <hr style={{ borderColor: "rgba(255,255,255,0.16)" }} />

                  <div style={{ maxHeight: "200px", overflowY: "auto" }}>
                    {vacancies.map((v) => (
                      <div
                        key={v.id}
                        className="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary"
                      >
                        <div>
                          <div className="fw-bold small">{v.title}</div>
                          <div className="small text-white-50">{v.category}</div>
                        </div>
                        <button
                          type="button"
                          className="staff_remove_row_btn"
                          onClick={() => handleDeleteJob(v.id)}
                        >
                          <FaTrash aria-hidden="true" /> Remove
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="ffs_vmanager_actions">
                    <button
                      type="button"
                      className="ffs_btn_outline"
                      onClick={handleDownloadJobsJson}
                    >
                      <FaDownload aria-hidden="true" /> Download jobs-config.json
                    </button>
                    <button
                      type="button"
                      className="ffs_btn_outline"
                      onClick={() => setVacancies(resetVacanciesList())}
                    >
                      <FaUndo aria-hidden="true" /> Reset Defaults
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};
