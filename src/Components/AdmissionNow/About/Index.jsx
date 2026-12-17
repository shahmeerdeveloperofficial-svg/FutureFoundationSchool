import React, { useEffect, useState } from "react";
import { useLocation } from "react-router";
import {
  FaUserGraduate,
  FaBriefcase,
  FaCheckCircle,
  FaWhatsapp,
  FaPaperPlane,
} from "react-icons/fa";
import { JobApplicationForm } from "../../Careers/JobApplicationForm";
import { DEFAULT_VACANCIES, fetchLatestVacancies } from "../../../utils/jobsConfig";
import "./About.css";

export const AdmissionForm = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("admission");
  const [vacancies, setVacancies] = useState(DEFAULT_VACANCIES);

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    foundUs: "",
    grade: "",
    city: "",
    campus: "",
    query: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search || "");
    if (params.get("tab") === "staff" || params.get("type") === "staff") {
      setActiveTab("staff");
    }
    fetchLatestVacancies().then(setVacancies);
  }, [location.search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.fullName.trim() || !formData.mobile.trim() || !formData.email.trim()) {
      setErrorMsg("Please fill in Student/Parent Name, Mobile Number, and Email.");
      return;
    }

    const referenceId = `FFS-ADM-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const payload = {
      applicationType: "student_admission",
      referenceId,
      submittedAt: new Date().toISOString(),
      ...formData,
    };

    try {
      const existing = JSON.parse(localStorage.getItem("admissionForms")) || [];
      existing.unshift(payload);
      localStorage.setItem("admissionForms", JSON.stringify(existing));
    } catch {}

    try {
      await fetch("/api/submit-application.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}

    setSubmittedRecord(payload);
    setFormData({
      fullName: "",
      mobile: "",
      email: "",
      foundUs: "",
      grade: "",
      city: "",
      campus: "",
      query: "",
    });
  };

  const buildWhatsAppLink = (rec) => {
    const msg = [
      `*FFS Online Student Admission — ${rec.referenceId}*`,
      `Name: ${rec.fullName}`,
      `Mobile: ${rec.mobile}`,
      `Email: ${rec.email}`,
      `Grade: ${rec.grade || "Not Specified"}`,
      `City: ${rec.city || "Not Specified"}`,
      rec.query ? `Notes: ${rec.query}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/923707503109?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section className="portal_section_wrapper">
      <div className="container">
        <div className="portal_tabs_bar" role="tablist" aria-label="Application Type">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "admission"}
            className={`portal_tab_btn ${activeTab === "admission" ? "is-active" : ""}`}
            onClick={() => setActiveTab("admission")}
          >
            <FaUserGraduate aria-hidden="true" />
            <span>Student Admission Form</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "staff"}
            className={`portal_tab_btn ${activeTab === "staff" ? "is-active" : ""}`}
            onClick={() => setActiveTab("staff")}
          >
            <FaBriefcase aria-hidden="true" />
            <span>Apply for Staff / Job</span>
          </button>
        </div>

        {activeTab === "staff" ? (
          <JobApplicationForm vacancies={vacancies} />
        ) : (
          <div className="admission-form">
            {submittedRecord ? (
              <div className="staff_receipt_card">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <FaCheckCircle style={{ fontSize: "2.2rem", color: "#F8D15E", flexShrink: 0 }} />
                  <div>
                    <span className="badge bg-warning text-dark mb-1">
                      Reference ID: {submittedRecord.referenceId}
                    </span>
                    <h2 className="h4 fw-bold mb-0 text-white">
                      Admission Inquiry Submitted Successfully!
                    </h2>
                  </div>
                </div>
                <p className="mb-4" style={{ color: "#E0ECFF" }}>
                  Thank you, <strong>{submittedRecord.fullName}</strong>. Our Admissions Office has recorded your request. You can also connect directly on WhatsApp for priority campus tour scheduling.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppLink(submittedRecord)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-success fw-bold px-4 py-2 rounded-pill d-inline-flex align-items-center gap-2"
                    style={{ backgroundColor: "#25D366", border: "none" }}
                  >
                    <FaWhatsapp /> Confirm via WhatsApp Admissions
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline-light px-4 py-2 rounded-pill"
                    onClick={() => setSubmittedRecord(null)}
                  >
                    Submit Another Form
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="form-title">
                  Student Admission <span>Application Form</span>
                </h2>
                <p className="form-subtitle">
                  Enroll your child from Play Group to F.Sc. across 70+ campuses. Fill out the form below and our Admissions Counselor will contact you shortly.
                </p>

                <form onSubmit={handleSubmit}>
                  {/* Row 1 */}
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="adm-fullName">Student / Parent Full Name *</label>
                      <input
                        id="adm-fullName"
                        type="text"
                        name="fullName"
                        placeholder="e.g. Abdullah Malik"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="adm-mobile">Mobile / WhatsApp Number *</label>
                      <input
                        id="adm-mobile"
                        type="tel"
                        name="mobile"
                        placeholder="e.g. 0300-1234567"
                        value={formData.mobile}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="adm-email">Email Address *</label>
                      <input
                        id="adm-email"
                        type="email"
                        name="email"
                        placeholder="e.g. abdullahmalik@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="adm-grade">Grade / Class Applying For</label>
                      <select
                        id="adm-grade"
                        name="grade"
                        value={formData.grade}
                        onChange={handleChange}
                      >
                        <option value="">Select a grade</option>
                        <option value="Playgroup / Montessori">Playgroup / Montessori</option>
                        <option value="Nursery">Nursery</option>
                        <option value="Prep / KG">Prep / KG</option>
                        <option value="Primary (Grades 1–5)">Primary (Grades 1–5)</option>
                        <option value="Middle (Grades 6–8)">Middle (Grades 6–8)</option>
                        <option value="Matric (Grades 9–10)">Matric (Grades 9–10)</option>
                        <option value="F.Sc. / College">F.Sc. / College</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="adm-city">City</label>
                      <select
                        id="adm-city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                      >
                        <option value="">Select a city</option>
                        <option value="Rawalpindi">Rawalpindi</option>
                        <option value="Islamabad">Islamabad</option>
                        <option value="Lahore">Lahore</option>
                        <option value="Karachi">Karachi</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="adm-foundUs">Where did you find us?</label>
                      <select
                        id="adm-foundUs"
                        name="foundUs"
                        value={formData.foundUs}
                        onChange={handleChange}
                      >
                        <option value="">Select an option</option>
                        <option value="Facebook">Facebook</option>
                        <option value="Instagram">Instagram</option>
                        <option value="Google Search">Google Search</option>
                        <option value="Friend/Family">Friend / Family</option>
                      </select>
                    </div>
                  </div>

                  {/* Query */}
                  <div className="form-group">
                    <label htmlFor="adm-query">Preferred Campus &amp; Query</label>
                    <textarea
                      id="adm-query"
                      name="query"
                      placeholder="Write your preferred campus location or any admission question here..."
                      value={formData.query}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  {errorMsg && (
                    <div className="alert alert-danger mt-3 fw-semibold" role="alert">
                      {errorMsg}
                    </div>
                  )}

                  <div className="text-center">
                    <button className="submit-btn" type="submit">
                      <FaPaperPlane aria-hidden="true" />
                      <span>Submit Admission Application</span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
