import React, { useEffect } from "react";
import "./About.css";
import Homework from "../../../assets/images/homework.webp";
import History_line from "../../../assets/images/history_line.webp";
import History_rocket from "../../../assets/images/history_rocket.webp";
import History_Img from "../../../assets/images/history_school.webp";
import Cur_line from "../../../assets/images/cur_line.webp";
import Cur_video from "../../../assets/images/cur_video.webp";
import Cur_brain from "../../../assets/images/cur_brain.webp";
import Cur_book from "../../../assets/images/cur_book.webp";
import Cur_world from "../../../assets/images/cur_world.webp";
import About_line from "../../../assets/images/about_line.webp";
import About_rocket from "../../../assets/images/about_rocket.webp";
import { Curdata } from "../../../Data/pro";

export const AboutSection = () => {

  return (
    <div className="container-fluid p-0 about_div" id="about">
      <div className="container-fluid p-0 position-relative overflow-hidden history_bg">
        <div className="container position-relative history_div">
          <img src={History_line} alt="" width="629" height="96" className="history_line" aria-hidden="true" loading="lazy" decoding="async" />
          <img src={History_rocket} alt="" width="89" height="89" className="history_rocket_img" aria-hidden="true" loading="lazy" decoding="async" />
          <div className="row align-items-center g-4">
            <div
              className="col-lg-6 col-md-6 d-flex justify-content-center justify-content-lg-start"
              data-aos="fade-left"
            >
              <img src={History_Img} alt="History of Our School - Future Foundation School Head Office" width="850" height="478" className="history_img" loading="lazy" decoding="async" />
            </div>
            <div className="col-lg-6 col-md-6 mt-3 mt-md-0" data-aos="fade-right">
              <h2 className="history_title">History of Our School</h2>
              <p className="history_desp">
                Future Foundation School began in 1998 with a clear mission. We inspire curiosity, critical thinking, and a love for learning. Today, we are proud to serve families across 70+ campuses in Pakistan.
              </p>
              <p className="history_desp">
                Our dedicated teachers provide quality education and individual care in every classroom. Guided by Islamic and cultural values, we focus on academic success and strong character. We prepare confident young leaders who are ready for tomorrow.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid currculum_bg p-0 position-relative overflow-hidden">
        <img src={About_line} alt="" width="468" height="63" className="history_line_img" data-aos="fade-up" aria-hidden="true" loading="lazy" decoding="async" />
        <img src={About_rocket} alt="" width="89" height="89" className="cur_rocket_img" data-aos="fade-up" aria-hidden="true" loading="lazy" decoding="async" />
          <div className="container cur_div">
            <h2 className="about_desp" data-aos="fade-up">
              Our Curriculum
            </h2>
            <p className="history_desp_one text-center" data-aos="fade-up">
            Our curriculum supports every stage of a child's growth. We blend modern academic subjects with hands-on practice and moral values. Students gain the knowledge, practical skills, and confidence they need to succeed.
          </p>
          <p className="history_desp_one text-center" data-aos="fade-up">
            Our curriculum is built upon the following core pillars: Montessori Wing, Global Skills, Digital Education, AI &amp; Robotics, STEAM Learning, and Competency-Based Education.
          </p>
          <div className="row cur_row_div pt-1">
            {Curdata.slice(0, 6).map((item) => (
              <div key={item.id} className="mt-3 col-lg-6" data-aos="fade-up">
                <div className="cur_body_data">
                  <div className="cur_thumb">
                    <img src={item.image} alt={`${item.name} curriculum icon`} width="169" height="146" className="cur_img" loading="lazy" decoding="async" />
                    <img src={item.imageone} alt="" width="169" height="149" className="cur_imageone" loading="lazy" decoding="async" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="cur_item">{item.name}</h3>
                    <p className="cur_desp">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <img src={Homework} alt="Curriculum homework exercises icon" width="128" height="128" className="cur_homwork" data-aos="fade-left" loading="lazy" decoding="async" />
        <img src={Cur_video} alt="" width="100" height="100" className="cur_video" data-aos="fade-right" loading="lazy" decoding="async" aria-hidden="true" />
        <img src={Cur_book} alt="" width="100" height="100" className="cur_book" data-aos="fade-left" loading="lazy" decoding="async" aria-hidden="true" />
        <img src={Cur_brain} alt="" width="100" height="100" className="cur_brain" data-aos="fade-right" loading="lazy" decoding="async" aria-hidden="true" />
        <img src={Cur_world} alt="" width="100" height="100" className="cur_world" data-aos="fade-left" loading="lazy" decoding="async" aria-hidden="true" />
        <img src={Cur_line} alt="" width="600" height="80" className="cur_line" loading="lazy" decoding="async" aria-hidden="true" />
      </div>
    </div>
  );
};
