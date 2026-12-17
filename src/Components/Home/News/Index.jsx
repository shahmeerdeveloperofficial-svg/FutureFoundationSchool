import React, { useState, useEffect, useRef } from "react";
import "./News.css";
import News from "../../../assets/images/news.webp";
import Line from "../../../assets/images/history_line.webp";
import Rocket from "../../../assets/images/history_rocket.webp";
import News_water from "../../../assets/images/news_water.webp";
import News_bulb from "../../../assets/images/news_bulb.webp";
import Homework from "../../../assets/images/homework.webp";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { NewsData, NewsDataSlider } from "../../../Data/pro";
import { MdArrowForward, MdArrowBack } from "react-icons/md";

export const NewsSection = () => {
  const isStaticRender = typeof window === "undefined"; // Run this effect only once when the component mounts

  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  const goToNext = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };

  // Function to go to the previous slide
  const goToPrev = () => {
    if (sliderRef.current) {
      sliderRef.current.slickPrev();
    }
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    afterChange: (index) => setActiveSlide(index),
  };

  return (
    <div className="container-fluid news_main p-0">
      <img src={News} alt="" width="500" height="500" className="news_img" aria-hidden="true" loading="lazy" decoding="async" />
      <img src={Line} alt="" width="629" height="96" className="news_line" aria-hidden="true" loading="lazy" decoding="async" />
      <img src={Rocket} alt="" width="89" height="89" className="news_rocket" aria-hidden="true" loading="lazy" decoding="async" />
      <div className="container news_content">
        <div className="d-flex align-items-center justify-content-between">
          <p className="news_title">School News & Events</p>
          <div className="d-flex align-items-center gap-3">
            <button className="news_prev_controller" onClick={goToPrev}>
              <MdArrowBack />
            </button>
            <button className="news_prev_controller" onClick={goToNext}>
              <MdArrowForward />
            </button>
          </div>
        </div>
        <div className="row pt-4">
          <div className="col-6 d-flex gap-3 flex-column">
            {NewsData.map((news) => (
              <div key={news.id} className="news_card_body">
                <p className="news_date_title">{news.date}</p>
                <h5 className="news_desp">{news.title}</h5>
                <p className="news_sub_desp">{news.description}</p>
                <a href="#" className="news_read">
                  Read more
                </a>
              </div>
            ))}
          </div>
          <div className="col-6">
            {isStaticRender ? (
              <div className="news_bg position-relative">
                <p className="news_bg_date">{NewsDataSlider[0].date}</p>
                <p className="news_bg_desp">{NewsDataSlider[0].title}</p>
                <p className="news_bg_sub_desp">{NewsDataSlider[0].description}</p>
                <button className="news_btn">
                  Read more
                  <div className="news_circle">
                    <MdArrowForward className="news_circle_icon" />
                  </div>
                </button>
              </div>
            ) : (
              <Slider ref={sliderRef} {...settings}>
                {NewsDataSlider.map((news) => (
                  <div key={news.id} className="news_bg position-relative">
                    <p className="news_bg_date">{news.date}</p>
                    <p className="news_bg_desp">{news.title}</p>
                    <p className="news_bg_sub_desp">{news.description}</p>
                    <button className="news_btn">
                      Read more
                      <div className="news_circle">
                        <MdArrowForward className="news_circle_icon" />
                      </div>
                    </button>

                    <div className="d-flex flex-column gap-2 indicator_div">
                      {NewsDataSlider.map((_, index) => (
                        <button
                          key={index}
                          className={`news_btn_one ${
                            index === activeSlide ? "news_active" : ""
                          }`}
                          onClick={() => sliderRef.current.slickGoTo(index)}
                        ></button>
                      ))}
                    </div>
                  </div>
                ))}
              </Slider>
            )}
          </div>
        </div>
      </div>
      <img src={News_water} alt="" width="128" height="128" className="news_water_img" aria-hidden="true" loading="lazy" decoding="async" />
      <img src={News_bulb} alt="" width="128" height="128" className="news_bulb_img" aria-hidden="true" loading="lazy" decoding="async" />
      <img src={Homework} alt="" width="128" height="128" className="news_homework_img" aria-hidden="true" loading="lazy" decoding="async" />
    </div>
  );
};
