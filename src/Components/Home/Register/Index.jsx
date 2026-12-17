import React, { useEffect } from "react";
import "./Register.css";
import Register from "../../../assets/images/register.webp";
import { MdArrowForward } from "react-icons/md";

export const RegisterSection = () => {

  const handleContactNavigate = () => {
    window.location.href = "/contact-us";
  };

  return (
    <div className="container-fluid p-0 register_bg">
      <div className="row m-0 register_main">
        <div className="col-lg-6 p-0">
          <img src={Register} alt="The Admission Process and Registration Guide" width="707" height="463" className="w-100 h-auto" data-aos="fade-up" loading="lazy" decoding="async" />
        </div>
        <div className="col-lg-6">
          <h2 className="reg_name" data-aos="fade-up">
            The Admission Process
          </h2>
          <p className="reg_desp" data-aos="fade-up">
            The admission process at Future Foundation Schools is designed to be simple, transparent, and welcoming. We believe that personal interaction between parents or authorized guardians, the prospective student, and our school representatives carries far greater value than any conventional entrance exam.
          </p>
          <div className="d-flex align-items-center gap-3" data-aos="fade-up">
            <button
              type="button"
              className="reg_btn"
              onClick={() => (window.location.href = "/admission-process")}
            >
              View Admission Steps
              <div className="reg_circle">
                <MdArrowForward className="reg_circle_icon" aria-hidden="true" />
              </div>
            </button>
            <button
              type="button"
              className="reg_btn_one"
              onClick={handleContactNavigate}
            >
              Contact Us
              <div className="reg_circle">
                <MdArrowForward className="reg_circle_icon" aria-hidden="true" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
