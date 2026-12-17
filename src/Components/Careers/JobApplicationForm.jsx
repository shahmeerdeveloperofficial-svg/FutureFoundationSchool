import React, { useEffect, useState } from "react";
import {
  FaPlus,
  FaTrash,
  FaCheckCircle,
  FaWhatsapp,
  FaEnvelope,
  FaFileUpload,
  FaBriefcase,
  FaPaperPlane,
} from "react-icons/fa";
import { DEFAULT_VACANCIES } from "../../utils/jobsConfig";
import "./Careers.css";

const EMPTY_QUALIFICATION = () => ({
  degree: "",
  institution: "",
  year: "",
  grade: "",
});

const EMPTY_EXPERIENCE = () => ({
  organization: "",
  role: "",
  duration: "",
});

export const JobApplicationForm = ({
  vacancies = DEFAULT_VACANCIES,
  preselectedPosition = "",
  preselectedCategory = "",
}) => {
  const [selectedPosition, setSelectedPosition] = useState(
    preselectedPosition || vacancies[0]?.title || "Montessori Directress"
  );
  const [customPosition, setCustomPosition] = useState("");
  const [roleCategory, setRoleCategory] = useState(
    preselectedCategory || vacancies[0]?.category || "Teaching"
  );

  // Personal & Contact Info
  const [personal, setPersonal] = useState({
    fullName: "",
    mobile: "",
    email: "",
    cnic: "",
    city: "Rawalpindi",
    preferredCampus: "Any Nearest FFS Campus",
    expectedSalary: "",
    availability: "Immediately",
    coverNote: "",
  });

  // Dynamic Category-Specific Details
  const [roleDetails, setRoleDetails] = useState({
    subjectSpecialization: "",
    preferredWing: "Primary (Grades 1–5)",
    demoAvailable: "Yes — Ready for Live Demo",
    adminDepartment: "Campus Administration / Coordinator",
    managementYears: "1–3 Years",
    supportSpecialty: "Physical Education & Sports",
  });

  // Dynamic Repeater Lists
  const [qualifications, setQualifications] = useState([EMPTY_QUALIFICATION()]);
  const [freshGraduate, setFreshGraduate] = useState(false);
  const [experiences, setExperiences] = useState([EMPTY_EXPERIENCE()]);
  const [cvFileInfo, setCvFileInfo] = useState(null);

  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedPosition) {
      setSelectedPosition(preselectedPosition);
      const matched = vacancies.find((v) => v.title === preselectedPosition);
      if (matched) {
        setRoleCategory(matched.category);
      }
    }
    if (preselectedCategory) {
      setRoleCategory(preselectedCategory);
    }
  }, [preselectedPosition, preselectedCategory, vacancies]);

  const handlePositionSelect = (value) => {
    setSelectedPosition(value);
    const matched = vacancies.find((v) => v.title === value);
    if (matched) {
      setRoleCategory(matched.category);
    }
  };

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonal((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleDetailsChange = (e) => {
    const { name, value } = e.target;
    setRoleDetails((prev) => ({ ...prev, [name]: value }));
  };

  const updateQualification = (idx, field, val) => {
    setQualifications((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: val } : row))
    );
  };

  const updateExperience = (idx, field, val) => {
    setExperiences((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: val } : row))
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setCvFileInfo(null);
      return;
    }
    setCvFileInfo({
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      type: file.type || "Document",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const finalJobTitle =
      selectedPosition === "__custom__" ? customPosition.trim() : selectedPosition;

    if (!finalJobTitle) {
      setErrorMsg("Please specify the job role you are applying for.");
      return;
    }

    if (!personal.fullName.trim() || !personal.mobile.trim() || !personal.email.trim()) {
      setErrorMsg("Please complete all required personal details (Name, Mobile, and Email).");
      return;
    }

    if (!qualifications[0]?.degree.trim()) {
      setErrorMsg("Please enter at least your highest academic degree / qualification.");
      return;
    }

    setSubmitting(true);
    const referenceId = `FFS-JOB-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const payload = {
      applicationType: "staff_career",
      referenceId,
      submittedAt: new Date().toISOString(),
      appliedPosition: finalJobTitle,
      roleCategory,
      personal,
      roleDetails,
      qualifications: qualifications.filter((q) => q.degree.trim()),
      freshGraduate,
      experiences: freshGraduate
        ? []
        : experiences.filter((ex) => ex.organization.trim() || ex.role.trim()),
      cvFile: cvFileInfo,
    };

    try {
      const existing =
        JSON.parse(window.localStorage.getItem("ffs_staff_applications_v1")) || [];
      existing.unshift(payload);
      window.localStorage.setItem("ffs_staff_applications_v1", JSON.stringify(existing));
    } catch {}

    try {
      await fetch("/api/submit-application.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}

    setSubmitting(false);
    setSubmittedRecord(payload);
  };

  const buildWhatsAppUrl = (rec) => {
    const qualSummary = rec.qualifications
      .map((q) => `${q.degree}${q.institution ? ` (${q.institution})` : ""}`)
      .join(", ");
    const msg = [
      `*FFS Staff Job Application — ${rec.referenceId}*`,
      `Position: ${rec.appliedPosition} (${rec.roleCategory})`,
      `Applicant: ${rec.personal.fullName}`,
      `Phone: ${rec.personal.mobile}`,
      `Email: ${rec.personal.email}`,
      `City / Campus: ${rec.personal.city} — ${rec.personal.preferredCampus}`,
      `Qualifications: ${qualSummary}`,
      rec.freshGraduate
        ? `Experience: Fresh Graduate`
        : `Experience: ${
            rec.experiences.map((e) => `${e.role} @ ${e.organization} (${e.duration})`).join("; ") ||
            "Mentioned in CV"
          }`,
      rec.cvFile ? `CV Attached in Portal: ${rec.cvFile.name}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/923707503109?text=${encodeURIComponent(msg)}`;
  };

  const buildMailtoUrl = (rec) => {
    const subject = `Staff Application: ${rec.appliedPosition} - ${rec.personal.fullName} (${rec.referenceId})`;
    const body = [
      `Reference ID: ${rec.referenceId}`,
      `Position Applied: ${rec.appliedPosition} (${rec.roleCategory})`,
      `Name: ${rec.personal.fullName}`,
      `Phone: ${rec.personal.mobile}`,
      `Email: ${rec.personal.email}`,
      `City & Preferred Campus: ${rec.personal.city} / ${rec.personal.preferredCampus}`,
      `Expected Salary: ${rec.personal.expectedSalary || "Negotiable"}`,
      `Qualifications: ${rec.qualifications.map((q) => `${q.degree} - ${q.institution} (${q.year})`).join(", ")}`,
      ``,
      `Cover Note:`,
      rec.personal.coverNote || "Please find my application details for your consideration.",
    ].join("\n");

    return `mailto:futuredocuments786@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  if (submittedRecord) {
    return (
      <div className="staff_form_shell">
        <div className="staff_receipt_card">
          <div className="d-flex align-items-center gap-3 mb-3">
            <FaCheckCircle style={{ fontSize: "2.4rem", color: "#F8D15E", flexShrink: 0 }} />
            <div>
              <span className="badge bg-warning text-dark mb-1">
                Reference ID: {submittedRecord.referenceId}
              </span>
              <h3 className="h4 fw-bold mb-0">
                Staff Application Received Successfully!
              </h3>
            </div>
          </div>
          <p className="mb-3" style={{ color: "#E0ECFF", lineHeight: 1.7 }}>
            Thank you, <strong>{submittedRecord.personal.fullName}</strong>. Your application for{" "}
            <strong>{submittedRecord.appliedPosition}</strong> has been recorded. For faster HR screening and to share your CV directly with our Head Office recruitment team, please forward your confirmation via WhatsApp or Email below:
          </p>
          <div className="d-flex flex-wrap gap-3 mb-4">
            <a
              href={buildWhatsAppUrl(submittedRecord)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success fw-bold px-4 py-2 rounded-pill d-inline-flex align-items-center gap-2"
              style={{ backgroundColor: "#25D366", border: "none" }}
            >
              <FaWhatsapp /> Send Application on WhatsApp HR
            </a>
            <a
              href={buildMailtoUrl(submittedRecord)}
              className="btn btn-warning fw-bold px-4 py-2 rounded-pill d-inline-flex align-items-center gap-2"
            >
              <FaEnvelope /> Email Application &amp; CV to HR
            </a>
            <button
              type="button"
              className="btn btn-outline-light px-4 py-2 rounded-pill"
              onClick={() => setSubmittedRecord(null)}
            >
              Submit Another Application
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="staff_form_shell" id="staff-application-form">
      <div className="staff_form_header">
        <span className="badge px-3 py-2 mb-2" style={{ backgroundColor: "#EAF2FD", color: "#0B43BD", fontWeight: 700 }}>
          <FaBriefcase className="me-1" aria-hidden="true" /> Dynamic Recruitment Portal
        </span>
        <h2>
          Staff &amp; Faculty <span>Job Application Form</span>
        </h2>
        <p>
          Select an open position or type your own desired role. Fields adapt dynamically to your career track, allowing you to add multiple qualifications and teaching/management experiences.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Block 1: Dynamic Position Selection */}
        <div className="staff_form_block staff_form_block--highlight">
          <div className="staff_block_title">
            <span>1. Position &amp; Career Track</span>
          </div>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="staff_field_label" htmlFor="staff-position">
                Desired Position *
              </label>
              <select
                id="staff-position"
                className="staff_select"
                value={selectedPosition}
                onChange={(e) => handlePositionSelect(e.target.value)}
                required
              >
                {vacancies.map((job) => (
                  <option key={job.id} value={job.title}>
                    {job.title} ({job.category})
                  </option>
                ))}
                <option value="__custom__">+ Other / Custom Role (Type Your Own)</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="staff_field_label" htmlFor="staff-category">
                Role Category (Adjusts Form Fields Automatically) *
              </label>
              <select
                id="staff-category"
                className="staff_select"
                value={roleCategory}
                onChange={(e) => setRoleCategory(e.target.value)}
                required
              >
                <option value="Teaching">Teaching / Academic Faculty</option>
                <option value="STEM">AI, Robotics &amp; STEM Lab</option>
                <option value="Administration">Administration / Campus Leadership</option>
                <option value="Support">Sports, Library &amp; Campus Support</option>
              </select>
            </div>

            {selectedPosition === "__custom__" && (
              <div className="col-12">
                <label className="staff_field_label" htmlFor="staff-custom-position">
                  Specify Custom Job Title *
                </label>
                <input
                  id="staff-custom-position"
                  type="text"
                  className="staff_input"
                  placeholder="e.g. O-Level Chemistry Teacher, Graphic Designer, Hostel Warden"
                  value={customPosition}
                  onChange={(e) => setCustomPosition(e.target.value)}
                  required
                />
              </div>
            )}
          </div>
        </div>

        {/* Block 2: Dynamic Role-Specific Fields */}
        <div className="staff_form_block">
          <div className="staff_block_title">
            <span>2. {roleCategory} Specialization Details</span>
          </div>

          {(roleCategory === "Teaching" || roleCategory === "STEM") && (
            <div className="row g-3">
              <div className="col-md-4">
                <label className="staff_field_label" htmlFor="role-subject">
                  Primary Subject / Skill Area *
                </label>
                <input
                  id="role-subject"
                  type="text"
                  name="subjectSpecialization"
                  className="staff_input"
                  placeholder="e.g. Mathematics, Montessori, AI & Python"
                  value={roleDetails.subjectSpecialization}
                  onChange={handleRoleDetailsChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="staff_field_label" htmlFor="role-wing">
                  Preferred School Wing
                </label>
                <select
                  id="role-wing"
                  name="preferredWing"
                  className="staff_select"
                  value={roleDetails.preferredWing}
                  onChange={handleRoleDetailsChange}
                >
                  <option value="Montessori / Early Years">Montessori / Early Years</option>
                  <option value="Primary (Grades 1–5)">Primary (Grades 1–5)</option>
                  <option value="Middle (Grades 6–8)">Middle (Grades 6–8)</option>
                  <option value="Matric (Grades 9–10)">Matric (Grades 9–10)</option>
                  <option value="F.Sc. / College Wing">F.Sc. / College Wing</option>
                  <option value="All Wings">Open to Any Wing</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="staff_field_label" htmlFor="role-demo">
                  Demo Lecture Readiness
                </label>
                <select
                  id="role-demo"
                  name="demoAvailable"
                  className="staff_select"
                  value={roleDetails.demoAvailable}
                  onChange={handleRoleDetailsChange}
                >
                  <option value="Yes — Ready for Live Demo">Yes — Ready for Live Demo</option>
                  <option value="Yes — With 1-Day Notice">Yes — With 1-Day Notice</option>
                  <option value="Online / Video Demo First">Online / Video Demo First</option>
                </select>
              </div>
            </div>
          )}

          {roleCategory === "Administration" && (
            <div className="row g-3">
              <div className="col-md-6">
                <label className="staff_field_label" htmlFor="role-dept">
                  Administrative Department
                </label>
                <select
                  id="role-dept"
                  name="adminDepartment"
                  className="staff_select"
                  value={roleDetails.adminDepartment}
                  onChange={handleRoleDetailsChange}
                >
                  <option value="Campus Administration / Coordinator">Campus Administration / Coordinator</option>
                  <option value="Admissions & Parent Counseling">Admissions &amp; Parent Counseling</option>
                  <option value="Accounts & Finance">Accounts &amp; Finance</option>
                  <option value="IT & LMS Administration">IT &amp; LMS Administration</option>
                  <option value="Front Desk / Reception">Front Desk / Reception</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="staff_field_label" htmlFor="role-mgmt">
                  Leadership / School Operations Experience
                </label>
                <select
                  id="role-mgmt"
                  name="managementYears"
                  className="staff_select"
                  value={roleDetails.managementYears}
                  onChange={handleRoleDetailsChange}
                >
                  <option value="Entry Level / Fresh">Entry Level / Fresh</option>
                  <option value="1–3 Years">1–3 Years</option>
                  <option value="3–5 Years">3–5 Years</option>
                  <option value="5+ Years">5+ Years Senior Leadership</option>
                </select>
              </div>
            </div>
          )}

          {roleCategory === "Support" && (
            <div className="row g-3">
              <div className="col-md-12">
                <label className="staff_field_label" htmlFor="role-support">
                  Area of Expertise
                </label>
                <select
                  id="role-support"
                  name="supportSpecialty"
                  className="staff_select"
                  value={roleDetails.supportSpecialty}
                  onChange={handleRoleDetailsChange}
                >
                  <option value="Physical Education & Sports">Physical Education &amp; Sports Coaching</option>
                  <option value="Science / Computer Lab Assistant">Science / Computer Lab Assistant</option>
                  <option value="School Library Management">School Library Management</option>
                  <option value="Campus Facilities & Transport Supervision">Campus Facilities &amp; Transport Supervision</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Block 3: Applicant Personal Details */}
        <div className="staff_form_block">
          <div className="staff_block_title">
            <span>3. Personal &amp; Campus Preference</span>
          </div>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="staff_field_label" htmlFor="staff-name">Full Name *</label>
              <input
                id="staff-name"
                type="text"
                name="fullName"
                className="staff_input"
                placeholder="e.g. Ayesha Khan"
                value={personal.fullName}
                onChange={handlePersonalChange}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="staff_field_label" htmlFor="staff-phone">Mobile / WhatsApp Number *</label>
              <input
                id="staff-phone"
                type="tel"
                name="mobile"
                className="staff_input"
                placeholder="e.g. 0300-1234567"
                value={personal.mobile}
                onChange={handlePersonalChange}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="staff_field_label" htmlFor="staff-email">Email Address *</label>
              <input
                id="staff-email"
                type="email"
                name="email"
                className="staff_input"
                placeholder="e.g. ayesha.khan@example.com"
                value={personal.email}
                onChange={handlePersonalChange}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="staff_field_label" htmlFor="staff-city">City *</label>
              <input
                id="staff-city"
                type="text"
                name="city"
                className="staff_input"
                placeholder="Rawalpindi / Islamabad / Lahore"
                value={personal.city}
                onChange={handlePersonalChange}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="staff_field_label" htmlFor="staff-campus">Preferred Campus</label>
              <select
                id="staff-campus"
                name="preferredCampus"
                className="staff_select"
                value={personal.preferredCampus}
                onChange={handlePersonalChange}
              >
                <option value="Any Nearest FFS Campus">Any Nearest FFS Campus</option>
                <option value="Main Campus (Misrial Road, Rawalpindi)">Main Campus (Misrial Road, Rawalpindi)</option>
                <option value="Rawalpindi Regional Campuses">Rawalpindi Regional Campuses</option>
                <option value="Islamabad Campuses">Islamabad Campuses</option>
                <option value="Other Network City">Other Network City</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="staff_field_label" htmlFor="staff-salary">Expected Monthly Salary (PKR)</label>
              <input
                id="staff-salary"
                type="text"
                name="expectedSalary"
                className="staff_input"
                placeholder="e.g. 45,000 - 65,000 PKR"
                value={personal.expectedSalary}
                onChange={handlePersonalChange}
              />
            </div>
          </div>
        </div>

        {/* Block 4: Dynamic Academic Qualifications */}
        <div className="staff_form_block">
          <div className="staff_block_title">
            <span>4. Academic Qualifications (Add Multiple Degrees) *</span>
            <button
              type="button"
              className="staff_add_row_btn"
              onClick={() => setQualifications((prev) => [...prev, EMPTY_QUALIFICATION()])}
            >
              <FaPlus aria-hidden="true" /> Add Qualification
            </button>
          </div>
          {qualifications.map((q, idx) => (
            <div className="staff_repeater_row" key={idx}>
              <div className="row g-2 align-items-end">
                <div className="col-md-4">
                  <label className="staff_field_label">Degree / Certificate *</label>
                  <input
                    type="text"
                    className="staff_input"
                    placeholder="e.g. BS Mathematics / M.A. English / Montessori Diploma"
                    value={q.degree}
                    onChange={(e) => updateQualification(idx, "degree", e.target.value)}
                    required={idx === 0}
                  />
                </div>
                <div className="col-md-4">
                  <label className="staff_field_label">University / Institute</label>
                  <input
                    type="text"
                    className="staff_input"
                    placeholder="e.g. Quaid-i-Azam University / AIOU"
                    value={q.institution}
                    onChange={(e) => updateQualification(idx, "institution", e.target.value)}
                  />
                </div>
                <div className="col-md-2">
                  <label className="staff_field_label">Year</label>
                  <input
                    type="text"
                    className="staff_input"
                    placeholder="e.g. 2023"
                    value={q.year}
                    onChange={(e) => updateQualification(idx, "year", e.target.value)}
                  />
                </div>
                <div className="col-md-2 d-flex align-items-center justify-content-between gap-2">
                  <div className="flex-grow-1">
                    <label className="staff_field_label">CGPA / %</label>
                    <input
                      type="text"
                      className="staff_input"
                      placeholder="3.6 / 82%"
                      value={q.grade}
                      onChange={(e) => updateQualification(idx, "grade", e.target.value)}
                    />
                  </div>
                  {qualifications.length > 1 && (
                    <button
                      type="button"
                      className="staff_remove_row_btn mt-4"
                      aria-label="Remove qualification"
                      onClick={() =>
                        setQualifications((prev) => prev.filter((_, i) => i !== idx))
                      }
                    >
                      <FaTrash aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Block 5: Dynamic Work Experience */}
        <div className="staff_form_block">
          <div className="staff_block_title">
            <span>5. Work Experience</span>
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <label className="d-inline-flex align-items-center gap-2 mb-0" style={{ fontSize: "0.86rem", fontWeight: 600, cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={freshGraduate}
                  onChange={(e) => setFreshGraduate(e.target.checked)}
                />
                <span>Fresh Graduate / First Teaching Role</span>
              </label>
              {!freshGraduate && (
                <button
                  type="button"
                  className="staff_add_row_btn"
                  onClick={() => setExperiences((prev) => [...prev, EMPTY_EXPERIENCE()])}
                >
                  <FaPlus aria-hidden="true" /> Add Experience
                </button>
              )}
            </div>
          </div>

          {!freshGraduate &&
            experiences.map((exp, idx) => (
              <div className="staff_repeater_row" key={idx}>
                <div className="row g-2 align-items-end">
                  <div className="col-md-5">
                    <label className="staff_field_label">School / Organization Name</label>
                    <input
                      type="text"
                      className="staff_input"
                      placeholder="e.g. Beaconhouse / City School / Govt College"
                      value={exp.organization}
                      onChange={(e) => updateExperience(idx, "organization", e.target.value)}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="staff_field_label">Role / Subjects Taught</label>
                    <input
                      type="text"
                      className="staff_input"
                      placeholder="e.g. Senior Science Teacher"
                      value={exp.role}
                      onChange={(e) => updateExperience(idx, "role", e.target.value)}
                    />
                  </div>
                  <div className="col-md-3 d-flex align-items-center gap-2">
                    <div className="flex-grow-1">
                      <label className="staff_field_label">Duration</label>
                      <input
                        type="text"
                        className="staff_input"
                        placeholder="e.g. 2021–2025 (4 yrs)"
                        value={exp.duration}
                        onChange={(e) => updateExperience(idx, "duration", e.target.value)}
                      />
                    </div>
                    {experiences.length > 1 && (
                      <button
                        type="button"
                        className="staff_remove_row_btn mt-4"
                        aria-label="Remove experience"
                        onClick={() =>
                          setExperiences((prev) => prev.filter((_, i) => i !== idx))
                        }
                      >
                        <FaTrash aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Block 6: CV Upload & Cover Note */}
        <div className="staff_form_block">
          <div className="staff_block_title">
            <span>6. Resume / CV &amp; Brief Introduction</span>
          </div>
          <div className="row g-3">
            <div className="col-md-5">
              <div className="staff_upload_box">
                <FaFileUpload style={{ fontSize: "1.8rem", color: "#0B43BD", marginBottom: "8px" }} aria-hidden="true" />
                <label className="staff_field_label" htmlFor="staff-cv-upload">
                  Attach CV / Resume (PDF, DOC, DOCX)
                </label>
                <input
                  id="staff-cv-upload"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="form-control form-control-sm mt-2"
                  onChange={handleFileChange}
                />
                {cvFileInfo && (
                  <p className="small text-success fw-semibold mt-2 mb-0">
                    Selected: {cvFileInfo.name} ({cvFileInfo.sizeKb} KB)
                  </p>
                )}
              </div>
            </div>
            <div className="col-md-7">
              <label className="staff_field_label" htmlFor="staff-cover">
                Why would you like to join Future Foundation School &amp; College?
              </label>
              <textarea
                id="staff-cover"
                name="coverNote"
                rows={4}
                className="staff_textarea"
                placeholder="Share your teaching philosophy, achievements, or availability..."
                value={personal.coverNote}
                onChange={handlePersonalChange}
              />
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="alert alert-danger fw-semibold" role="alert">
            {errorMsg}
          </div>
        )}

        <div className="text-center mt-3">
          <button
            type="submit"
            className="staff_submit_btn"
            disabled={submitting}
          >
            <FaPaperPlane aria-hidden="true" />
            <span>{submitting ? "Submitting Application..." : "Submit Staff Application"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
