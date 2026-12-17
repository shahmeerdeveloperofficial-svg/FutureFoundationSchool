import React, { useState } from "react";
import { useNavigate } from "react-router";
import "./Location.css";
import Map from "../../../assets/images/map_icon.webp";
import Circle from "../../../assets/images/map_circle.webp";
import location_line from "../../../assets/images/location_line.webp";
import Map_circle from "../../../assets/images/cur_circle.webp";
import Map_rocket from "../../../assets/images/about_rocket.webp";
import { FaGraduationCap } from "react-icons/fa";

export const LocationSection = () => {
  const [cityQuery, setCityQuery] = useState("");
  const navigate = useNavigate();

  const handleFindCampus = (e) => {
    e.preventDefault();
    const trimmed = cityQuery.trim();
    navigate(trimmed ? `/our-campuses?city=${encodeURIComponent(trimmed)}` : "/our-campuses");
  };

  return (
    <div className="container-fluid location_main_div p-0 overflow-hidden">
      <div className="row m-0">
        <div className="col-lg-6 p-0 location_bg position-relative">
          <img src={Map} alt="" width="482" height="616" className="map_icon" data-aos="fade-left" aria-hidden="true" loading="lazy" decoding="async" />
          <img
            src={Circle}
            alt=""
            width="347"
            height="347"
            className="map_yellow_circle"
            data-aos="fade-left"
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
          <div className="position-relative">
            <img
              src={location_line}
              alt=""
              width="347"
              height="347"
              className="map_line"
              data-aos="fade-right"
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <img
              src={Map_rocket}
              alt=""
              width="89"
              height="89"
              className="map_rocket"
              data-aos="fade-right"
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <img
              src={Map_circle}
              alt=""
              width="169"
              height="149"
              className="map_circle_img"
              data-aos="fade-right"
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <div className="map_main_div">
              <div
                className="d-flex align-items-center gap-3 map_badge_row"
                data-aos="fade-up"
              >
                <div className="map_campus_emblem" aria-hidden="true">
                  <FaGraduationCap />
                </div>
                <div>
                  <p className="map_name">70+</p>
                  <p className="map_cap">Campuses</p>
                </div>
              </div>
              <h2 className="map_loc" data-aos="fade-up">
                Our Locations
              </h2>
              <p className="map_find" data-aos="fade-up">
                Find Out Our Campus Near You.
              </p>
              <form className="map_input_body" data-aos="fade-up" onSubmit={handleFindCampus}>
                <label htmlFor="campus-city-search" className="visually-hidden">Select City</label>
                <input
                  id="campus-city-search"
                  type="text"
                  placeholder="Select City"
                  aria-label="Select City"
                  className="map_input"
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                />
                <button type="submit" className="map_find_now">Find Now</button>
              </form>
            </div>
          </div>
        </div>
        <div className="col-lg-6 p-0">
          <iframe
            title="Future Foundation School Campus Locations Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106389.83298142784!2d72.93574724333932!3d33.561630353449104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df948974419acb%3A0x984357e1632d30f!2sRawalpindi%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1739156070719!5m2!1sen!2s"
            height="450"
            className="map_load"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};
