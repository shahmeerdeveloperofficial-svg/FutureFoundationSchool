import React, { useState, useEffect, useRef } from "react";
import "./Hero.css";
import Dream from "../../../assets/video/DREAM.mp4";
import Hero from "../../../assets/images/hero_one.webp";
import Hero_one from "../../../assets/images/hero_two.webp";
import Hero_two from "../../../assets/images/hero.webp";
import Hero_line from "../../../assets/images/hero_line.webp";
import Hero_rocket from "../../../assets/images/hero_rocket.webp";
import Hero_Img_one from "../../../assets/images/hero_img_one.webp";
import hero_img from "../../../assets/images/hero_img.webp";
import Hero_ellipse from "../../../assets/images/hero_ellipse.webp";
import { MdArrowForward } from "react-icons/md";

export const HeroSection = () => {
  const [videoSrc, setVideoSrc] = useState(null);

  useEffect(() => {
    const startVideo = () => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => setVideoSrc(Dream), { timeout: 3500 });
      } else {
        setTimeout(() => setVideoSrc(Dream), 2500);
      }
    };

    if (document.readyState === "complete") {
      startVideo();
    } else {
      window.addEventListener("load", startVideo, { once: true });
    }
  }, []);

  const [modalOpen, setModalOpen] = useState(false);

  const overlayStyle = {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1200,
  };

  const modalStyle = {
    background: "#061D52",
    color: "#ffffff",
    padding: "clamp(1rem, 4vw, 1.75rem)",
    borderRadius: "16px",
    width: "min(92%, 640px)",
    maxHeight: "85vh",
    overflowY: "auto",
    boxShadow: "0 8px 32px rgba(11,67,189,0.35)",
    border: "2px solid #D4AF37",
    position: "relative",
  };

  const closeBtnStyle = {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "#0B43BD",
    border: "2px solid #D4AF37",
    color: "#fff",
    fontSize: "1.5rem",
    cursor: "pointer",
    lineHeight: 1,
    borderRadius: "50%",
    width: "36px",
    height: "36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <div className="container-fluid p-0 position-relative hero_main_div">
      <div className="video_container position-relative">
        <video
          width="100%"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          id="customVideo"
        >
          {videoSrc && <source src={videoSrc} type="video/mp4" />}
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="hero_top_wave">
        <svg viewBox="0 0 1440 90" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="hero_curve_svg" aria-hidden="true">
          <path d="M0,35 C360,85 1080,20 1440,55 L1440,90 L0,90 Z" fill="#061D52" />
        </svg>
      </div>
      <div className="container position-relative hero_div ">
        <img src={Hero_line} alt="" width="629" height="96" className="hero_line_img " aria-hidden="true" loading="lazy" decoding="async" />
        <img src={Hero_rocket} alt="" width="89" height="89" className="hero_rocket_img " aria-hidden="true" loading="lazy" decoding="async" />
        <div className="row">
          <div className="col-lg-6 ps-4 pe-4 ps-sm-0 pe-sm-0" data-aos="fade-left">
            <p className="hero_title">About Us</p>
            <h1 className="hero_sub_title">A Leading School Chain in Pakistan – Future Foundation School</h1>
            <p className="hero_desp">
              Future Foundation School began in 1998 under the vision of Mr. &amp; Mrs. Rana Sohail Ahmed. With dedicated mentors and modern classrooms, our school network has grown across Pakistan.
            </p>
            <p className="hero_desp pt-4">
              We focus on academic quality, strong character, and Islamic values. Our teachers help every child discover their talents and prepare for a bright, successful future.
            </p>
            <button
              className="hero_btn"
              aria-label="Explore now"
              type="button"
              onClick={() => setModalOpen(true)}
            >
              Explore Now
              <div className="hero_circle">
                <MdArrowForward className="hero_circle_icon" aria-hidden="true" />
              </div>
            </button>
          </div>
          <div
            className="col-lg-6 d-flex justify-content-center position-relative mt-4 mt-sm-4 mt-md-4 mt-lg-0"
            data-aos="fade-right"
          >
            <img src={Hero_Img_one} alt="" width="475" height="521" className="hero_second_img" aria-hidden="true" loading="lazy" decoding="async" />
            <img src={hero_img} alt="Future Foundation School Students" width="486" height="547" className="hero_main_img" fetchpriority="high" loading="eager" decoding="async" />
            <img src={Hero_ellipse} alt="" width="92" height="92" className="hero_ellipse" aria-hidden="true" loading="lazy" decoding="async" />
            <img src={Hero_ellipse} alt="" width="92" height="92" className="hero_ellipse_one" aria-hidden="true" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
      <div className="hero_bottom_wave">
        <svg viewBox="0 0 1440 90" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: "100%", height: "70px", display: "block", marginBottom: "-1px" }} aria-hidden="true">
          <path d="M0,35 C360,85 1080,20 1440,55 L1440,90 L0,90 Z" fill="#e7f0fb" />
        </svg>
      </div>

      {modalOpen && (
        <div
          style={overlayStyle}
          role="dialog"
          aria-modal="true"
          aria-label="Information modal"
        >
          <div style={modalStyle}>
            <button
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              className="buttonStyle"
            >
              &times;
            </button>

            <h2 className="modal-head" >About Future Foundation</h2>
            <p className="modal-desp" style={{ fontFamily:"Montserrat", marginBottom: "0.5rem", lineHeight: 1.6 }}>
              The inspiration behind establishing Future Foundation School stemmed from the visionary leadership of Rana Sohail Ahmed, whose lifelong ambition has been to reform the community through quality education. Throughout his distinguished career, he has made significant contributions to upgrading educational standards across society.
            </p>
            <p className="modal-desp" style={{ fontFamily:"Montserrat", marginBottom: "0.5rem", lineHeight: 1.6 }}>
              In 1998, Future Foundation School embarked on its journey to fulfill the vision set forth by Rana Sohail Ahmed and Mrs. Rana Sohail Ahmed. Since its inception, and by the grace of Allah Almighty, the institution has experienced continuous growth. Over the years, the school has achieved numerous educational and societal milestones, remaining steadfast in its commitment to promoting national and Islamic values.
            </p>
            <p className="modal-desp" style={{ fontFamily:"Montserrat", marginBottom: "0.5rem", lineHeight: 1.6 }}>
              Setting a benchmark of unparalleled academic excellence, Future Foundation School proudly secured the 1st Position Worldwide in the Federal Board examinations a remarkable feat achieved twice, first in 2019 and again in 2024.
            </p>
           
          </div>
        </div>
      )}
    </div>
  );
};
