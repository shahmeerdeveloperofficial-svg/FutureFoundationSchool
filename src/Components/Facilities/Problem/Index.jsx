import React, { useEffect } from "react";
import "./Problem.css";
import Rainbow from "../../../assets/images/facilities/rainbow.webp";
import Testing from "../../../assets/images/facilities/testing.webp";

export const ProblemSection = () => {

  return (
    <div className="container-fluid p-0 mt-5">
      <div className="container position-relative">
        <h1 className="fac-pro-title">Problem Solving</h1>
        <h1 className="fac-about-title">Extra Curricular Activity</h1>
        <div className="d-flex justify-content-center">
          <p className="fac-pro-desp">
            Extra-curricular learning gives students space to think, create, and
            solve problems in practical ways. Through competitions, model
            displays, sports, and talent-based events, students learn how to
            apply knowledge with confidence and teamwork.
          </p>
        </div>
        <img src={Rainbow} alt="" width="358" height="184" className="fac-pro-raibow-img" aria-hidden="true" loading="lazy" decoding="async" />
        <img src={Testing} alt="" width="482" height="644" className="fac-pro-testing-img" aria-hidden="true" loading="lazy" decoding="async" />
        <div className="row">
          <div className="col-lg-4">

          </div>
        </div>
      </div>
    </div>
  );
};
