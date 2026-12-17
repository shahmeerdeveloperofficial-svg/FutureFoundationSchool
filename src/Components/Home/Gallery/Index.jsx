import React, { useState, useEffect } from "react";
import "./Gallery.css";
import { MdZoomIn, MdClose, MdNavigateNext, MdNavigateBefore } from "react-icons/md";

// import all 26 gallery images
import img01 from "../../../assets/images/gallery/ffs_gallery_01.webp";
import img02 from "../../../assets/images/gallery/ffs_gallery_02.webp";
import img03 from "../../../assets/images/gallery/ffs_gallery_03.webp";
import img04 from "../../../assets/images/gallery/ffs_gallery_04.webp";
import img05 from "../../../assets/images/gallery/ffs_gallery_05.webp";
import img06 from "../../../assets/images/gallery/ffs_gallery_06.webp";
import img07 from "../../../assets/images/gallery/ffs_gallery_07.webp";
import img08 from "../../../assets/images/gallery/ffs_gallery_08.webp";
import img09 from "../../../assets/images/gallery/ffs_gallery_09.webp";
import img10 from "../../../assets/images/gallery/ffs_gallery_10.webp";
import img11 from "../../../assets/images/gallery/ffs_gallery_11.webp";
import img12 from "../../../assets/images/gallery/ffs_gallery_12.webp";
import img13 from "../../../assets/images/gallery/ffs_gallery_13.webp";
import img14 from "../../../assets/images/gallery/ffs_gallery_14.webp";
import img15 from "../../../assets/images/gallery/ffs_gallery_15.webp";
import img16 from "../../../assets/images/gallery/ffs_gallery_16.webp";
import img17 from "../../../assets/images/gallery/ffs_gallery_17.webp";
import img18 from "../../../assets/images/gallery/ffs_gallery_18.webp";
import img19 from "../../../assets/images/gallery/ffs_gallery_19.webp";
import img20 from "../../../assets/images/gallery/ffs_gallery_20.webp";
import img21 from "../../../assets/images/gallery/ffs_gallery_21.webp";
import img22 from "../../../assets/images/gallery/ffs_gallery_22.webp";
import img23 from "../../../assets/images/gallery/ffs_gallery_23.webp";
import img24 from "../../../assets/images/gallery/ffs_gallery_24.webp";
import img25 from "../../../assets/images/gallery/ffs_gallery_25.webp";
import img26 from "../../../assets/images/gallery/ffs_gallery_26.webp";

const galleryData = [
  {
    id: 1,
    image: img01,
    category: "campus",
    badge: "State-of-the-Art Campus",
    title: "Future Foundation School Main Campus",
    description: "Our modern campus features smart classrooms and bright spaces that inspire young learners."
  },
  {
    id: 2,
    image: img02,
    category: "sports",
    badge: "Sports Gala",
    title: "Vibrant Cheerleading & Athletic Spirit",
    description: "Students show teamwork and energy during our annual sports gala on our green sports grounds."
  },
  {
    id: 3,
    image: img03,
    category: "sports",
    badge: "Annual Sports Day",
    title: "Annual Sports Day Celebration",
    description: "Students and teachers celebrate sportsmanship, fitness, and team spirit during sports day."
  },
  {
    id: 4,
    image: img04,
    category: "academics",
    badge: "Excellence Awards",
    title: "Recognizing Academic Stars",
    description: "Honoring top students with merit trophies and awards for outstanding school results."
  },
  {
    id: 5,
    image: img05,
    category: "events",
    badge: "Character & Values",
    title: "Soulful Dua & Islamic Values",
    description: "Building moral values in young minds through daily prayers and Islamic character programs."
  },
  {
    id: 6,
    image: img06,
    category: "sports",
    badge: "Track & Field",
    title: "Junior Champions Track Race",
    description: "Young students compete in sprint races, building health habits and confidence early."
  },
  {
    id: 7,
    image: img07,
    category: "academics",
    badge: "FBISE Top Positions",
    title: "FBISE Result Declaration Ceremony",
    description: "Celebrating top positions in board exams alongside teachers and proud families."
  },
  {
    id: 8,
    image: img26,
    category: "events",
    badge: "Grand Convention",
    title: "Mega Annual Convention & Prize Distribution",
    description: "Chairman Rana Sohail Ahmed addresses families at our annual prize distribution event."
  },
  {
    id: 9,
    image: img09,
    category: "events",
    badge: "Annual Festival",
    title: "Colors of Culture & Creativity",
    description: "Students share artistic talents, stage plays, and speeches at the annual school festival."
  },
  {
    id: 10,
    image: img10,
    category: "academics",
    badge: "1st Position Worldwide",
    title: "Worldwide 1st Position in Federal Board",
    description: "Celebrating Aqsa Farooq for earning 1st position worldwide in federal board exams."
  },
  {
    id: 11,
    image: img11,
    category: "campus",
    badge: "Interactive Learning",
    title: "Collaborative Learning Environments",
    description: "Teachers guide students through interactive lessons, creative experiments, and team projects."
  },
  {
    id: 12,
    image: img12,
    category: "events",
    badge: "Leadership & Honors",
    title: "Student Council Investiture",
    description: "Welcoming new student leaders and building a sense of service, teamwork, and care."
  },
  {
    id: 13,
    image: img13,
    category: "sports",
    badge: "Sports Gala Medals",
    title: "Trophy & Medal Distribution",
    description: "Proud winners receive medals and ribbons for their great effort in sports."
  },
  {
    id: 14,
    image: img14,
    category: "academics",
    badge: "Merit Distinction",
    title: "Academic Honor Roll Awards",
    description: "Celebrating students who earned top marks with honor medals and merit certificates."
  },
  {
    id: 15,
    image: img15,
    category: "events",
    badge: "Stage & Drama",
    title: "Junior Angels Stage Performance",
    description: "Early year students share national songs and poetry in a cheerful stage show."
  },
  {
    id: 16,
    image: img16,
    category: "sports",
    badge: "Team Spirit",
    title: "Inter-House Football & Games",
    description: "Building friendship, fair play, and fitness through lively school sports matches."
  },
  {
    id: 17,
    image: img17,
    category: "events",
    badge: "National Days",
    title: "Pakistan Day & Independence Celebrations",
    description: "Students celebrate national days with speeches, anthems, and flag presentations."
  },
  {
    id: 18,
    image: img18,
    category: "academics",
    badge: "Board Position Holders",
    title: "Exemplary Board Results",
    description: "Teachers stand proudly with top achievers who set great records in board exams."
  },
  {
    id: 19,
    image: img19,
    category: "campus",
    badge: "Science & Robotics",
    title: "Hands-on Science & Innovation Lab",
    description: "Students explore science tools, build circuits, and test projects in modern labs."
  },
  {
    id: 20,
    image: img20,
    category: "academics",
    badge: "Historic Distinction",
    title: "Grand Felicitation of Top Achievers",
    description: "School leaders present special honors to top board achievers and their parents."
  },
  {
    id: 21,
    image: img21,
    category: "sports",
    badge: "Athletic Excellence",
    title: "Annual Sports Champions on the Podium",
    description: "Sports winners stand on the winners podium after exciting track and field games."
  },
  {
    id: 22,
    image: img22,
    category: "events",
    badge: "Annual Function",
    title: "Grand Annual Function & Musical Tableaux",
    description: "A joyful event celebrating student plays, cultural songs, and creative arts on stage."
  },
  {
    id: 23,
    image: img23,
    category: "campus",
    badge: "Early Childhood",
    title: "Montessori & Playgroup Learning Zone",
    description: "A safe, cheerful room where little learners explore, build motor skills, and play."
  },
  {
    id: 24,
    image: img24,
    category: "events",
    badge: "Youth Talent Hunt",
    title: "Talent Hunt & Public Speaking Gala",
    description: "Students find their voice and share their skills in drawing, speech, and writing."
  },
  {
    id: 25,
    image: img25,
    category: "events",
    badge: "Khidmat-e-Walidain",
    title: "Respect for Parents & Moral Values",
    description: "Teaching students respect, gratitude, and care for parents through meaningful school programs."
  },
  {
    id: 26,
    image: img08,
    category: "academics",
    badge: "Board Position Recognition",
    title: "National Pride & Academic Glories",
    description: "Honoring outstanding students whose board exam achievements bring joy to our school."
  }
];

const categories = [
  { key: "all", label: "All Memories", count: 26 },
  { key: "sports", label: "Sports & Gala", count: 8 },
  { key: "academics", label: "Academic & Awards", count: 6 },
  { key: "events", label: "Events & Conventions", count: 8 },
  { key: "campus", label: "Campus Life", count: 4 }
];

export const GallerySection = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(12);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const filteredData = activeFilter === "all"
    ? galleryData
    : galleryData.filter(item => item.category === activeFilter);

  const displayedData = filteredData.slice(0, visibleCount);

  const openLightbox = (index) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % displayedData.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + displayedData.length) % displayedData.length);
  };

  return (
    <section className="gallery_section position-relative" aria-label="Campus Gallery">
      <div className="container position-relative gallery_container">
        {/* Section Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="gallery_badge">CAMPUS LIFE &amp; MEMORIES</span>
          <h2 className="gallery_main_title">Glimpses of Excellence &amp; Vibrant Life at FFS</h2>
          <div className="gallery_title_underline" aria-hidden="true"></div>
          <p className="gallery_main_desc">
            Discover campus life at Future Foundation School. We celebrate academic honors, lively sports days, and inspiring character-building events.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="gallery_filter_wrapper mb-5" data-aos="fade-up" data-aos-delay="100" role="toolbar" aria-label="Filter gallery categories">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              className={`gallery_filter_btn ${activeFilter === cat.key ? "active" : ""}`}
              onClick={() => {
                setActiveFilter(cat.key);
                setVisibleCount(12);
              }}
              aria-pressed={activeFilter === cat.key}
            >
              {cat.label}
              <span className="filter_count_tag">{cat.key === "all" ? galleryData.length : galleryData.filter(i => i.category === cat.key).length}</span>
            </button>
          ))}
        </div>

        {/* 4 Columns per Row Responsive Grid */}
        <div className="row g-4 gallery_grid">
          {displayedData.map((item, index) => (
            <div
              key={item.id}
              className="col-xl-3 col-lg-3 col-md-6 col-sm-6 col-12"
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100}
            >
              <div className="gallery_card h-100">
                <button
                  type="button"
                  className="gallery_img_wrapper bg-transparent border-0 p-0 text-start w-100"
                  onClick={() => openLightbox(index)}
                  aria-label={`View full image: ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    width="800"
                    height="533"
                    className="gallery_img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="gallery_img_overlay">
                    <span className="gallery_zoom_btn">
                      <MdZoomIn className="zoom_icon" aria-hidden="true" />
                    </span>
                    <span className="gallery_view_hint">Click to enlarge</span>
                  </div>
                  <span className="gallery_category_badge">{item.badge}</span>
                </button>

                <div className="gallery_card_body">
                  <h3 className="gallery_card_title">{item.title}</h3>
                  <p className="gallery_card_desc">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More / Show All Button */}
        {visibleCount < filteredData.length && (
          <div className="text-center mt-5" data-aos="fade-up">
            <button
              type="button"
              className="gallery_load_more_btn"
              onClick={() => setVisibleCount(filteredData.length)}
            >
              View All {filteredData.length} Pictures
              <span className="btn_glow_circle" aria-hidden="true"></span>
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedImageIndex !== null && displayedData[selectedImageIndex] && (
        <div
          className="gallery_lightbox_overlay"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview modal"
        >
          <div className="gallery_lightbox_content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox_close_btn" onClick={closeLightbox} aria-label="Close image">
              <MdClose aria-hidden="true" />
            </button>

            <button
              className="lightbox_nav_btn lightbox_prev"
              onClick={prevImage}
              aria-label="Previous image"
            >
              <MdNavigateBefore aria-hidden="true" />
            </button>

            <button
              className="lightbox_nav_btn lightbox_next"
              onClick={nextImage}
              aria-label="Next image"
            >
              <MdNavigateNext aria-hidden="true" />
            </button>

            <div className="lightbox_img_box">
              <img
                src={displayedData[selectedImageIndex].image}
                alt={displayedData[selectedImageIndex].title}
                width="800"
                height="533"
                className="lightbox_img"
              />
            </div>

            <div className="lightbox_caption">
              <span className="lightbox_badge">{displayedData[selectedImageIndex].badge}</span>
              <h3 className="lightbox_title">{displayedData[selectedImageIndex].title}</h3>
              <p className="lightbox_desc">{displayedData[selectedImageIndex].description}</p>
              <span className="lightbox_counter">
                {selectedImageIndex + 1} of {displayedData.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
