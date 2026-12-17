import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import "./Leadership.css";
import ChairmanImg from "../../../assets/images/owner.webp";
import DirectorImg from "../../../assets/images/director2.webp";
import CoDirectorImg from "../../../assets/images/doc/co-director-cutout.webp";
import OwnerBg from "../../../assets/images/owner_bg.webp";
import OwnerEllipse from "../../../assets/images/owner_ellipse.webp";
import { FaQuoteLeft, FaCrown } from "react-icons/fa";
import { MdArrowForward } from "react-icons/md";

const leadershipData = {
  chairman: {
    key: "chairman",
    tabLabel: "Chairman's Message",
    name: "Rana Sohail Ahmed",
    designation: "Founder & Chairman",
    image: ChairmanImg,
    imageClass: "",
    quoteTitle: "Truly A Great Place To Think, Discover & Grow!",
    message:
      "We inspire students to think critically and explore the world with curiosity. Dedicated teachers guide each child on their learning journey. At Future Foundation School, our caring faculty supports the individual needs of every pupil. When you join our school, we partner with you to nurture your child's talents and build a purposeful future.",
    linkUrl: "/chairman-message",
  },
  director: {
    key: "director",
    tabLabel: "Director's Message",
    name: "Mrs. Saima Waqas",
    designation: "Director",
    image: DirectorImg,
    imageClass: "",
    quoteTitle: "Empowering Future Leaders & Inspiring Excellence!",
    message:
      "We provide a balanced education that goes beyond textbooks. Our goal is to develop character, confidence, and leadership in every student. We combine modern digital tools with strong moral values. In our classrooms, children learn to question, create, work together, and achieve their best.",
    linkUrl: "/principal-message",
  },
  codirector: {
    key: "codirector",
    tabLabel: "Co-Director's Message",
    name: "Mrs. Noreen Faisal",
    designation: "Co-Director",
    image: CoDirectorImg,
    imageClass: "leadership_portrait_img--codirector",
    quoteTitle: "Leadership Is About Inspiring Others & Fostering Innovation!",
    message:
      "We foster a culture of excellence, kindness, and innovation. Our primary goal is to give students the confidence and skills they need for a changing world. We focus on moral growth, hands-on learning, and personal care. Every child receives the support they need to thrive and become a responsible citizen.",
    linkUrl: "/philosophy",
  },
};

export const LeadershipSection = () => {
  const [activeKey, setActiveKey] = useState("chairman");

  const activeLeader = leadershipData[activeKey];

  return (
    <section className="container-fluid leadership_section p-0" id="leadership">
      <div className="container px-3 px-sm-4">
        {/* Section Header */}
        <div className="text-center leadership_header_wrap" data-aos="fade-up">
          <div className="leadership_kicker">
            <FaCrown className="leadership_kicker_icon" aria-hidden="true" />
            <span>Executive Leadership &amp; Vision</span>
          </div>
          <h2 className="leadership_main_title">Words of Wisdom from Our Leadership</h2>
          <p className="leadership_subtitle">
            Meet the distinguished mentors guiding Future Foundation School &amp; College toward academic excellence and strong character.
          </p>
        </div>

        {/* 3 Interactive Leader Preview Cards */}
        <div className="row g-3 g-md-4 justify-content-center leadership_nav_cards_row" data-aos="fade-up">
          {Object.keys(leadershipData).map((key) => {
            const leader = leadershipData[key];
            const isActive = activeKey === key;
            return (
              <div key={key} className="col-12 col-md-4">
                <button
                  type="button"
                  className={`leadership_nav_card ${isActive ? "active" : ""}`}
                  onClick={() => setActiveKey(key)}
                  aria-pressed={isActive}
                >
                  <div className="leadership_nav_avatar_wrap">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      width="88"
                      height="88"
                      className={`leadership_nav_avatar ${leader.imageClass}`}
                      loading="lazy"
                      decoding="async"
                    />
                    {isActive && <span className="leadership_nav_active_ring" />}
                  </div>
                  <div className="leadership_nav_text">
                    <h3 className="leadership_nav_name">{leader.name}</h3>
                    <span className="leadership_nav_role">{leader.designation}</span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Active Executive Spotlight Showcase Card */}
        <div className="leadership_card" data-aos="fade-up" key={activeKey}>
          <div className="leadership_card_top_accent" />
          <div className="leadership_card_watermark">FFS</div>

          <div className="row g-4 g-lg-5 align-items-center">
            {/* Left Column: Portrait with Blue Orbiting Animation */}
            <div className="col-lg-5 col-xl-4 leadership_portrait_col">
              <div className="leadership_portrait_stage">
                {/* Organic Backdrop */}
                <img
                  src={OwnerBg}
                  alt=""
                  width="347"
                  height="334"
                  className="leadership_portrait_bg"
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />

                {/* Dashed Orbit Ring */}
                <img
                  src={OwnerEllipse}
                  alt=""
                  width="325"
                  height="325"
                  className="leadership_portrait_ellipse"
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />

                {/* Orbiting Blue Circle Animation */}
                <div className="leadership_orbit_circle" aria-hidden="true">
                  <span className="leadership_orbit_inner_glint" />
                </div>

                {/* Leader Portrait */}
                <div className="leadership_portrait_inner">
                  <img
                    src={activeLeader.image}
                    alt={activeLeader.name}
                    width={activeKey === "codirector" ? 420 : 337}
                    height={activeKey === "codirector" ? 594 : 337}
                    className={`leadership_portrait_img ${activeLeader.imageClass}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <h3 className="leadership_name">{activeLeader.name}</h3>
              <span className="leadership_designation_pill">
                {activeLeader.designation}
              </span>
              <p className="leadership_org_text">Future Foundation School &amp; College</p>
            </div>

            {/* Right Column: Quote & Message Content */}
            <div className="col-lg-7 col-xl-8 leadership_content_col">
              <div className="leadership_quote_badge">
                <FaQuoteLeft aria-hidden="true" />
              </div>
              <h3 className="leadership_quote_title">{activeLeader.quoteTitle}</h3>
              <p className="leadership_text">{activeLeader.message}</p>

              <div className="leadership_card_footer">
                <Link
                  to={activeLeader.linkUrl}
                  className="leadership_readmore_btn"
                >
                  <span>Read Full Message</span>
                  <MdArrowForward size={18} aria-hidden="true" />
                </Link>
                <span className="leadership_footer_brand">
                  Official Leadership Address
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
