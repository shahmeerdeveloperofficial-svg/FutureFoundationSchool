import React, { useState, useEffect } from "react";
import { Layout } from "../layout/Index";
import { HeroSection } from "../Components/Home/Hero/Index";
import { LeadershipSection } from "../Components/Home/Leadership/Index";
import { AboutSection } from "../Components/Home/About/Index";
import { LocationSection } from "../Components/Home/Location/Index";
import { RegisterSection } from "../Components/Home/Register/Index";
import { NewsSection } from "../Components/Home/News/Index";
import { ParentsSection } from "../Components/Home/Parents/Index";
import { TeacherSection } from "../Components/Home/Teacher/Index";
import { ProfessionalSection } from "../Components/Home/Professional/Index";
import { GallerySection } from "../Components/Home/Gallery/Index";
import { CampusVideoSection } from "../Components/Home/CampusVideo/Index";
import { FaWhatsappSquare } from "react-icons/fa";
import Scroll from "../assets/images/scroll.webp";

export const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Handle scroll event to show/hide button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Layout>
      <HeroSection />
      <LeadershipSection />
      <AboutSection />
      <LocationSection />
      <TeacherSection />
      <ProfessionalSection />
      <GallerySection />
      <CampusVideoSection />
      <RegisterSection />
      {/* <NewsSection /> */}
      <ParentsSection />
      
      <a
        href="https://wa.me/923707503109"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Future Foundation School on WhatsApp"
        className="position-fixed"
        style={{
          fontSize: "3.5rem",
          color: "#25D366",
          zIndex: "4",
          bottom: "10px",
          right: "10px",
          transition: "transform 0.3s ease-in-out",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "translateY(-5px)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "translateY(0)")
        }
      >
        <FaWhatsappSquare aria-hidden="true" />
      </a>

      {isVisible && (
        <button
          type="button"
          aria-label="Scroll to top of page"
          className="position-fixed bg-transparent border-0 p-0"
          onClick={scrollToTop}
          style={{
            zIndex: "4",
            bottom: "10px",
            left: "20px",
            transition: "transform 0.3s ease-in-out",
            cursor: "pointer",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-5px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          <img src={Scroll} alt="" width="40" height="40" aria-hidden="true" loading="lazy" decoding="async" />
        </button>
      )}
    </Layout>
  );
};

