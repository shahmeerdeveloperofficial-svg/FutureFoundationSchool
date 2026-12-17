import React, { useState } from "react";
import { useNavigate } from "react-router";
import "./Location.css";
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
      <div className="row m-0 align-items-stretch">
        <div className="col-lg-6 p-0 location_bg position-relative d-flex align-items-center">
          <div className="map_main_div w-100">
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
                placeholder="Select City (e.g. Rawalpindi, Islamabad, Lahore)"
                aria-label="Select City"
                className="map_input"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
              />
              <button type="submit" className="map_find_now">Find Now</button>
            </form>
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
