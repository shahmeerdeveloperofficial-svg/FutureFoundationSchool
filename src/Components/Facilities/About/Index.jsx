import React, { useEffect } from "react";
import "./About.css";
import About from "../../../assets/images/facilities/about.webp";
import About_one from "../../../assets/images/facilities/about-one.webp";
import About_two from "../../../assets/images/facilities/about-two.webp";

export const AboutSection = () => {

  return (
    <div className="container-fluid p-0 mt-4 bg-fac-color">
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src={About} alt="" width="314" height="248" className="pt-5" aria-hidden="true" loading="lazy" decoding="async" />
          </div>
          <div className="d-flex flex-column align-items-center">
            <img src={About_two} alt="" width="152" height="119" aria-hidden="true" loading="lazy" decoding="async" />
            <span className="fac-about-main d-block mb-1">Our Curriculum</span>
            <h2 className="fac-about-title">Modern Campus Facilities &amp; Holistic Infrastructure</h2>
            <p className="fac-about-desp">
              At Future Foundation School, our academic curriculum is meticulously designed to match the cognitive, affective, and psychomotor developmental milestones of our students. We believe in providing a progressive learning environment that balances robust modern education with deep-rooted values.
            </p>
            <p className="fac-about-desp">
              Our curriculum is built upon the following core pillars: Montessori Wing, Global Skills, Digital Education, AI & Robotics, STEAM Learning, Competency-Based Education, Qur'an & Seerat as Syllabus, and Character Building & Personality Development.
            </p>
          </div>
          <div className="col-4">
            <img src={About_one} alt="" width="342" height="323" className="pt-5" aria-hidden="true" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
};
