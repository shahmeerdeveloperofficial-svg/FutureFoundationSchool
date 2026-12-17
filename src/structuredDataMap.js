/**
 * Future Foundation School & College — Structured Data (Schema.org / JSON-LD) Registry
 * 
 * Compliant with:
 * - Schema.org Vocabulary
 * - Google Search Central Structured Data Guidelines
 * - Google Rich Results Specifications (Course, BreadcrumbList, EducationalOrganization, ProfilePage)
 */

import { videos } from "./Data/videos.js";

const BASE_URL = "https://futurefoundationschool.edu.pk";
const LOGO_URL = `${BASE_URL}/logo.png`;

function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return LOGO_URL;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${BASE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export const schoolProvider = {
  "@type": "EducationalOrganization",
  "@id": `${BASE_URL}/#school`,
  "name": "Future Foundation School & College",
  "url": `${BASE_URL}/`,
  "sameAs": "https://futurefoundationschool.edu.pk/"
};

export const schoolEntity = {
  "@type": ["School", "EducationalOrganization"],
  "@id": `${BASE_URL}/#school`,
  "name": "Future Foundation School & College",
  "alternateName": ["FFS", "Future Foundation School"],
  "url": `${BASE_URL}/`,
  "logo": {
    "@type": "ImageObject",
    "@id": `${BASE_URL}/#logo`,
    "url": LOGO_URL,
    "contentUrl": LOGO_URL,
    "caption": "Future Foundation School & College Official Logo"
  },
  "image": LOGO_URL,
  "foundingDate": "1998",
  "founder": {
    "@type": "Person",
    "@id": `${BASE_URL}/#founder`,
    "name": "Rana Sohail Ahmed",
    "jobTitle": "Founder & Chairman"
  },
  "description": "Future Foundation School & College offers premier Montessori to College education across 70+ campuses in Pakistan, inspiring excellence and values.",
  "telephone": "+923707503109",
  "email": "futuredocuments786@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Baraf Khana Chowk, Misrial Road",
    "addressLocality": "Rawalpindi",
    "addressRegion": "Punjab",
    "postalCode": "46000",
    "addressCountry": "PK"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 33.56163,
    "longitude": 72.935747
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+923707503109",
      "email": "futuredocuments786@gmail.com",
      "contactType": "Admissions & General Inquiries",
      "areaServed": "PK",
      "availableLanguage": ["English", "Urdu"]
    }
  ],
  "sameAs": [
    "https://www.facebook.com/FutureFoundationSchools",
    "https://www.instagram.com/futurefoundationschool/",
    "https://www.youtube.com/@FutureFoundationSchool",
    "https://www.tiktok.com/@futurefoundationschool"
  ]
};

export const websiteEntity = {
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  "url": `${BASE_URL}/`,
  "name": "Future Foundation School & College",
  "publisher": {
    "@id": `${BASE_URL}/#school`
  },
  "inLanguage": "en"
};

function createBreadcrumbs(items) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${items[items.length - 1].url}#breadcrumb`,
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

export const structuredDataMap = {
  // 1. Homepage
  "/": {
    "@context": "https://schema.org",
    "@graph": [
      schoolEntity,
      websiteEntity,
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/#webpage`,
        "url": `${BASE_URL}/`,
        "name": "Future Foundation School & College | Premier School Network",
        "description": "Future Foundation School & College offers premier Montessori to College education across 70+ campuses in Pakistan, inspiring excellence and values.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "about": { "@id": `${BASE_URL}/#school` },
        "inLanguage": "en"
      }
    ]
  },

  // 2. LMS Portal
  "/lms": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/lms#webpage`,
        "url": `${BASE_URL}/lms`,
        "name": "Smart Classrooms & LMS | Future Foundation Schools",
        "description": "Future Foundation School combines interactive smart boards and digital learning tools to create engaging classrooms for early through secondary education.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/lms#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Digital Learning & LMS", url: `${BASE_URL}/lms` }
      ])
    ]
  },

  // 3. Facilities
  "/facilities": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${BASE_URL}/facilities#webpage`,
        "url": `${BASE_URL}/facilities`,
        "name": "Campus Facilities & Curriculum | Future Foundation Schools",
        "description": "Explore modern campus facilities, science labs, smart classrooms, sports turf, and educational amenities across Future Foundation School branches.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "about": { "@id": `${BASE_URL}/#school` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/facilities#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Facilities", url: `${BASE_URL}/facilities` }
      ])
    ]
  },

  // 4. Chairman's Message
  "/chairman-message": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${BASE_URL}/chairman-message#webpage`,
        "url": `${BASE_URL}/chairman-message`,
        "name": "Chairman's Message | Future Foundation Schools",
        "description": "Read the message from Founder and Chairman Rana Sohail Ahmed on academic vision, holistic growth, and educational excellence at Future Foundation School.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "mainEntity": {
          "@type": "Person",
          "@id": `${BASE_URL}/#chairman`,
          "name": "Rana Sohail Ahmed",
          "jobTitle": "Founder & Chairman",
          "worksFor": { "@id": `${BASE_URL}/#school` },
          "description": "Founder and Chairman of Future Foundation School & College, dedicated to reforming communities through quality, values-led education."
        },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/chairman-message#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Explore", url: `${BASE_URL}/chairman-message` },
        { name: "Chairman Message", url: `${BASE_URL}/chairman-message` }
      ])
    ]
  },

  // 5. Director's Message
  "/principal-message": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${BASE_URL}/principal-message#webpage`,
        "url": `${BASE_URL}/principal-message`,
        "name": "Director's Message | Future Foundation Schools",
        "description": "Read the message from Director Mrs. Saima Waqas on nurturing student potential, academic rigor, and character formation at Future Foundation School.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "mainEntity": {
          "@type": "Person",
          "@id": `${BASE_URL}/#director`,
          "name": "Mrs. Saima Waqas",
          "jobTitle": "Director",
          "worksFor": { "@id": `${BASE_URL}/#school` },
          "description": "Director of Future Foundation School & College, leading holistic educational development and academic achievement."
        },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/principal-message#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Explore", url: `${BASE_URL}/principal-message` },
        { name: "Director Message", url: `${BASE_URL}/principal-message` }
      ])
    ]
  },

  // 6. Co-Director's Message / Educational Philosophy
  "/philosophy": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${BASE_URL}/philosophy#webpage`,
        "url": `${BASE_URL}/philosophy`,
        "name": "Educational Philosophy & Co-Director's Message | Future Foundation Schools",
        "description": "Discover Future Foundation School's educational philosophy and message from Co-Director Mrs. Noreen Faisal on values-led instruction and student mentorship.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "mainEntity": {
          "@type": "Person",
          "@id": `${BASE_URL}/#codirector`,
          "name": "Mrs. Noreen Faisal",
          "jobTitle": "Co-Director",
          "worksFor": { "@id": `${BASE_URL}/#school` },
          "description": "Co-Director of Future Foundation School & College, championing innovative pedagogical standards and compassionate mentorship."
        },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/philosophy#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Explore", url: `${BASE_URL}/philosophy` },
        { name: "Co-Director Message", url: `${BASE_URL}/philosophy` }
      ])
    ]
  },

  // 7. Montessori Wing (Course)
  "/montessori-wing": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/montessori-wing#course`,
        "name": "Montessori Early Childhood Education Program",
        "description": "Activity-based early childhood education designed to foster sensory awareness, fine motor skills, language acquisition, and independent curiosity.",
        "provider": schoolProvider,
        "educationalLevel": "Early Childhood Education / Pre-School",
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "In-Person",
            "courseWorkload": "PT5H",
            "instructor": {
              "@type": "EducationalOrganization",
              "name": "Future Foundation Montessori Wing Faculty"
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/montessori-wing#webpage`,
        "url": `${BASE_URL}/montessori-wing`,
        "name": "Montessori Wing | Future Foundation Schools",
        "description": "Explore Future Foundation School's Montessori wing offering child-centric learning, sensory development, and foundational literacy in caring classrooms.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/montessori-wing#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Curriculum", url: `${BASE_URL}/facilities` },
        { name: "Montessori Wing", url: `${BASE_URL}/montessori-wing` }
      ])
    ]
  },

  // 8. Digital Education (Course)
  "/digital-education": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/digital-education#course`,
        "name": "Digital Education & Computer Literacy Program",
        "description": "Interactive computing, digital citizenship, Technology-Enhanced Learning (TEL), and modern digital skills integrated into foundational school years.",
        "provider": schoolProvider,
        "educationalLevel": "Primary and Secondary Education",
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "In-Person",
            "courseWorkload": "PT6H",
            "instructor": {
              "@type": "EducationalOrganization",
              "name": "Digital Literacy Faculty"
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/digital-education#webpage`,
        "url": `${BASE_URL}/digital-education`,
        "name": "Digital Education | Future Foundation Schools",
        "description": "Learn how Future Foundation School prepares pupils for a technology-driven world with interactive smart classrooms, coding concepts, and digital literacy.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/digital-education#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Curriculum", url: `${BASE_URL}/facilities` },
        { name: "Digital Education", url: `${BASE_URL}/digital-education` }
      ])
    ]
  },

  // 9. AI & Robotics (Course)
  "/ai-robotics": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/ai-robotics#course`,
        "name": "Artificial Intelligence & Robotics Curriculum",
        "description": "Hands-on robotics hardware engineering, interactive coding, computational thinking, and practical STEM discovery for school-age students.",
        "provider": schoolProvider,
        "educationalLevel": "Primary, Middle, and Secondary School",
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "In-Person",
            "courseWorkload": "PT6H",
            "instructor": {
              "@type": "EducationalOrganization",
              "name": "Robotics & STEM Faculty"
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/ai-robotics#webpage`,
        "url": `${BASE_URL}/ai-robotics`,
        "name": "AI & Robotics | Future Foundation Schools",
        "description": "Future Foundation School introduces students to AI, robotics, and problem-solving through hands-on projects, coding workshops, and STEM discovery.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/ai-robotics#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Curriculum", url: `${BASE_URL}/facilities` },
        { name: "AI & Robotics", url: `${BASE_URL}/ai-robotics` }
      ])
    ]
  },

  // 10. STEAM (Course)
  "/steam": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/steam#course`,
        "name": "STEAM Integrated Learning Program",
        "description": "Interdisciplinary learning combining Science, Technology, Engineering, Arts, and Mathematics to foster analytical reasoning, creativity, and practical problem-solving.",
        "provider": schoolProvider,
        "educationalLevel": "Primary and Secondary School",
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "In-Person",
            "courseWorkload": "PT6H",
            "instructor": {
              "@type": "EducationalOrganization",
              "name": "STEAM Department Instructors"
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/steam#webpage`,
        "url": `${BASE_URL}/steam`,
        "name": "STEAM Education | Future Foundation Schools",
        "description": "Discover STEAM learning at Future Foundation School, uniting science, technology, engineering, arts, and mathematics for hands-on, creative problem-solving.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/steam#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Curriculum", url: `${BASE_URL}/facilities` },
        { name: "STEAM", url: `${BASE_URL}/steam` }
      ])
    ]
  },

  // 11. Competency-Based Education (Course)
  "/competency-based-education": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/competency-based-education#course`,
        "name": "Competency-Based Academic Curriculum",
        "description": "Student-centered educational model prioritizing deep conceptual understanding, practical application, and verifiable mastery over rote memorization.",
        "provider": schoolProvider,
        "educationalLevel": "Elementary to Secondary Education",
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "In-Person",
            "courseWorkload": "PT6H",
            "instructor": {
              "@type": "EducationalOrganization",
              "name": "Academic Assessment Council"
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/competency-based-education#webpage`,
        "url": `${BASE_URL}/competency-based-education`,
        "name": "Competency-Based Education | Future Foundation Schools",
        "description": "Future Foundation School emphasizes competency-based learning, focusing on student mastery, practical application, and measurable learning outcomes.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/competency-based-education#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Curriculum", url: `${BASE_URL}/facilities` },
        { name: "Competency-Based Education", url: `${BASE_URL}/competency-based-education` }
      ])
    ]
  },

  // 12. Personality Development (Course)
  "/personality-development": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/personality-development#course`,
        "name": "Personality Development & Leadership Program",
        "description": "Public speaking circles, debate training, emotional intelligence, confidence building, and cross-cultural communication skills.",
        "provider": schoolProvider,
        "educationalLevel": "Primary to Higher Secondary",
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "In-Person",
            "courseWorkload": "PT4H",
            "instructor": {
              "@type": "EducationalOrganization",
              "name": "Leadership Mentorship Staff"
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/personality-development#webpage`,
        "url": `${BASE_URL}/personality-development`,
        "name": "Personality Development | Future Foundation Schools",
        "description": "Learn how Future Foundation School builds confidence, communication skills, emotional intelligence, and leadership through structured co-curriculars.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/personality-development#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Curriculum", url: `${BASE_URL}/facilities` },
        { name: "Personality Development", url: `${BASE_URL}/personality-development` }
      ])
    ]
  },

  // 13. Character Building (Course)
  "/character-building": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/character-building#course`,
        "name": "Character Building & Tarbiyah Program",
        "description": "Holistic moral development instilling universal values, Akhlaq, empathy, integrity, and responsible community citizenship.",
        "provider": schoolProvider,
        "educationalLevel": "All Grade Levels (Montessori to College)",
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "In-Person",
            "courseWorkload": "PT4H",
            "instructor": {
              "@type": "EducationalOrganization",
              "name": "Moral & Ethics Faculty"
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/character-building#webpage`,
        "url": `${BASE_URL}/character-building`,
        "name": "Character Building | Future Foundation Schools",
        "description": "Discover Future Foundation School's character building initiative, fostering integrity, respect, empathy, and social responsibility across every campus.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/character-building#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Curriculum", url: `${BASE_URL}/facilities` },
        { name: "Character Building", url: `${BASE_URL}/character-building` }
      ])
    ]
  },

  // 14. Qur'an & Seerat (Course)
  "/quran-o-seerat": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/quran-o-seerat#course`,
        "name": "Qur'an & Seerat-un-Nabi Integrated Syllabus",
        "description": "Tajweed-based Qur'anic recitation, translation, ethics, and practical lessons from the noble life (Seerat) of Prophet Muhammad (PBUH).",
        "provider": schoolProvider,
        "educationalLevel": "Montessori to Matriculation / College",
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "In-Person",
            "courseWorkload": "PT5H",
            "instructor": {
              "@type": "EducationalOrganization",
              "name": "Islamic Studies & Tajweed Faculty"
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/quran-o-seerat#webpage`,
        "url": `${BASE_URL}/quran-o-seerat`,
        "name": "Qur'an & Seerat | Future Foundation Schools",
        "description": "Explore the Qur'an and Seerat curriculum at Future Foundation School, integrating Islamic teachings, moral reflection, and spiritual growth with academics.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/quran-o-seerat#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Curriculum", url: `${BASE_URL}/facilities` },
        { name: "Qur'an & Seerat", url: `${BASE_URL}/quran-o-seerat` }
      ])
    ]
  },

  // 15. Outdoor Educational Trips
  "/outdoor-educational-trips": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/outdoor-educational-trips#webpage`,
        "url": `${BASE_URL}/outdoor-educational-trips`,
        "name": "Outdoor Educational Trips | Future Foundation Schools",
        "description": "Discover experiential field trips, historical visits, and nature exploration programs that extend student learning outside the classroom.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/outdoor-educational-trips#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Holistic", url: `${BASE_URL}/outdoor-educational-trips` },
        { name: "Outdoor Educational Trips", url: `${BASE_URL}/outdoor-educational-trips` }
      ])
    ]
  },

  // 16. Physical Development (Course / Athletics)
  "/physical-development": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${BASE_URL}/physical-development#course`,
        "name": "Physical Education & Athletics Program",
        "description": "Structured physical education, track and field events, football, cricket, sports galas, and fitness training for physical wellness and athletic discipline.",
        "provider": schoolProvider,
        "educationalLevel": "All Grade Levels",
        "hasCourseInstance": [
          {
            "@type": "CourseInstance",
            "courseMode": "In-Person",
            "courseWorkload": "PT4H",
            "instructor": {
              "@type": "EducationalOrganization",
              "name": "Sports & Physical Education Coaches"
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/physical-development#webpage`,
        "url": `${BASE_URL}/physical-development`,
        "name": "Physical Development | Future Foundation Schools",
        "description": "Learn about sports, physical education, track galas, and fitness programs supporting healthy lifestyles and teamwork at Future Foundation School.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/physical-development#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Holistic", url: `${BASE_URL}/physical-development` },
        { name: "Physical Development", url: `${BASE_URL}/physical-development` }
      ])
    ]
  },

  // 17. Talent Hunt (Intellectual Development)
  "/intellectual-development": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/intellectual-development#webpage`,
        "url": `${BASE_URL}/intellectual-development`,
        "name": "Talent Hunt & Intellectual Development | Future Foundation Schools",
        "description": "Explore the Talent Hunt Day and Multiple Intelligences Framework at Future Foundation School, celebrating artistic, linguistic, and scientific gifts.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/intellectual-development#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Holistic", url: `${BASE_URL}/intellectual-development` },
        { name: "Talent Hunt", url: `${BASE_URL}/intellectual-development` }
      ])
    ]
  },

  // 18. Admission Process
  "/admission-process": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/admission-process#webpage`,
        "url": `${BASE_URL}/admission-process`,
        "name": "Admission Process | Future Foundation Schools",
        "description": "Follow the step-by-step admission process for Future Foundation School, from application and campus tour to readiness assessment and enrollment.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/admission-process#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Admission", url: `${BASE_URL}/admission-process` },
        { name: "Admission Process", url: `${BASE_URL}/admission-process` }
      ])
    ]
  },

  // 19. Discipline & Code of Dress
  "/disipline+code-of-dress": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/disipline+code-of-dress#webpage`,
        "url": `${BASE_URL}/disipline+code-of-dress`,
        "name": "Dress Code & Discipline | Future Foundation Schools",
        "description": "Review uniform guidelines, code of conduct, punctuality standards, and campus discipline expectations for Future Foundation School students.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/disipline+code-of-dress#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Admission", url: `${BASE_URL}/admission-process` },
        { name: "Dress Code & Discipline", url: `${BASE_URL}/disipline+code-of-dress` }
      ])
    ]
  },

  // 20. Online Admission Portal
  "/admissionnow": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/admissionnow#webpage`,
        "url": `${BASE_URL}/admissionnow`,
        "name": "Online Admission Application | Future Foundation Schools",
        "description": "Apply online for admission to Future Foundation School campuses. Simple registration for Montessori, Primary, Middle, Matric, and College sessions.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/admissionnow#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Admission", url: `${BASE_URL}/admission-process` },
        { name: "Apply Online", url: `${BASE_URL}/admissionnow` }
      ])
    ]
  },

  // 21. Contact Us
  "/contact-us": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${BASE_URL}/contact-us#webpage`,
        "url": `${BASE_URL}/contact-us`,
        "name": "Contact Us | Future Foundation Schools",
        "description": "Get in touch with Future Foundation School head office in Rawalpindi for admission queries, campus details, phone numbers, and location map.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "mainEntity": {
          "@type": "School",
          "@id": `${BASE_URL}/#school`,
          "name": "Future Foundation School & College",
          "telephone": "+923707503109",
          "email": "futuredocuments786@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Baraf Khana Chowk, Misrial Road",
            "addressLocality": "Rawalpindi",
            "addressRegion": "Punjab",
            "postalCode": "46000",
            "addressCountry": "PK"
          }
        },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/contact-us#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Contact Us", url: `${BASE_URL}/contact-us` }
      ])
    ]
  },

  // 22. Franchise Silent Features
  "/franchise-offer": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/franchise-offer#webpage`,
        "url": `${BASE_URL}/franchise-offer`,
        "name": "School Network Silent Features | Future Foundation Schools",
        "description": "Explore the distinctive academic, technical, and operational features of joining the Future Foundation School nationwide education franchise network.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/franchise-offer#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "School Network", url: `${BASE_URL}/franchise-offer` },
        { name: "Salient Features", url: `${BASE_URL}/franchise-offer` }
      ])
    ]
  },

  // 23. Franchise Model
  "/franchise-model": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/franchise-model#webpage`,
        "url": `${BASE_URL}/franchise-model`,
        "name": "Franchise Model & Partnership | Future Foundation Schools",
        "description": "Learn about the Future Foundation School franchise model, school setup support, teacher training, academic curriculum, and nationwide brand reach.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/franchise-model#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "School Network", url: `${BASE_URL}/franchise-model` },
        { name: "Franchise Model", url: `${BASE_URL}/franchise-model` }
      ])
    ]
  },

  // 24. Our Campuses
  "/our-campuses": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemPage",
        "@id": `${BASE_URL}/our-campuses#webpage`,
        "url": `${BASE_URL}/our-campuses`,
        "name": "Our Campuses | Future Foundation Schools",
        "description": "Locate Future Foundation School campuses across Pakistan, including Rawalpindi, Islamabad, and nationwide branch locations offering quality education.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "about": { "@id": `${BASE_URL}/#school` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/our-campuses#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "School Network", url: `${BASE_URL}/our-campuses` },
        { name: "Our Campuses", url: `${BASE_URL}/our-campuses` }
      ])
    ]
  },

  // 25. Videos Listing Page: /videos
  "/videos": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${BASE_URL}/videos#webpage`,
        "url": `${BASE_URL}/videos`,
        "name": "School Videos & Event Highlights | Future Foundation School",
        "description": "Watch videos from Future Foundation School & College: annual sports day, prize distribution, model exhibitions, Talent Hunt and student activities in Pakistan.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "about": { "@id": `${BASE_URL}/#school` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/videos#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Videos", url: `${BASE_URL}/videos` }
      ]),
      {
        "@type": "ItemList",
        "@id": `${BASE_URL}/videos#itemlist`,
        "name": "Future Foundation School Videos",
        "numberOfItems": videos.length,
        "itemListElement": videos.map((v, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": v.title,
          "url": `${BASE_URL}/videos/${v.slug}`
        }))
      }
    ]
  },

  // 26. Campus Video Tour Page (excludes background DREAM video from VideoObject per SEO rules)
  "/videos/our-school": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemPage",
        "@id": `${BASE_URL}/videos/our-school#webpage`,
        "url": `${BASE_URL}/videos/our-school`,
        "name": "Campus Video Tour | Future Foundation School & College",
        "description": "Watch an authentic video tour of campus life, modern classrooms, robotics labs, and student activities across Future Foundation School & College campuses in Pakistan.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "about": { "@id": `${BASE_URL}/#school` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/videos/our-school#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Videos", url: `${BASE_URL}/videos` },
        { name: "Campus Video Tour", url: `${BASE_URL}/videos/our-school` }
      ])
    ]
  },

  ...Object.fromEntries(
    videos.map((v) => {
      const cleanTitle = v.title.replace(/\s*\|\s*Future Foundation School.*$/i, "");
      const pageUrl = `${BASE_URL}/videos/${v.slug}`;
      const videoObj = {
        "@type": "VideoObject",
        "@id": `${pageUrl}#video`,
        "name": v.title,
        "description": v.description,
        "thumbnailUrl": [toAbsoluteUrl(v.thumbnail || v.thumbnailFallback)],
        "uploadDate": v.uploadDate,
        "duration": v.duration,
        ...(v.youtubeId
          ? { "embedUrl": `https://www.youtube.com/embed/${v.youtubeId}` }
          : { "contentUrl": toAbsoluteUrl(v.videoFile) }),
        "publisher": {
          "@type": "Organization",
          "name": "Future Foundation School & College",
          "logo": {
            "@type": "ImageObject",
            "url": LOGO_URL
          }
        }
      };

      return [
        `/videos/${v.slug}`,
        {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              "url": pageUrl,
              "name": v.title,
              "description": v.description,
              "isPartOf": { "@id": `${BASE_URL}/#website` },
              "about": { "@id": `${BASE_URL}/#school` },
              "inLanguage": "en",
              "breadcrumb": { "@id": `${pageUrl}#breadcrumb` }
            },
            createBreadcrumbs([
              { name: "Home", url: `${BASE_URL}/` },
              { name: "Videos", url: `${BASE_URL}/videos` },
              { name: cleanTitle, url: pageUrl }
            ]),
            videoObj
          ]
        }
      ];
    })
  ),

  // 26. Staff Careers & Dynamic Job Application Portal
  "/careers": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/careers#webpage`,
        "url": `${BASE_URL}/careers`,
        "name": "Careers & Staff Job Application | Future Foundation School & College",
        "description": "Apply online for teaching, Montessori, STEM, AI & robotics, and administrative staff positions across Future Foundation School & College campuses.",
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "about": { "@id": `${BASE_URL}/#school` },
        "inLanguage": "en",
        "breadcrumb": { "@id": `${BASE_URL}/careers#breadcrumb` }
      },
      createBreadcrumbs([
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Careers", url: `${BASE_URL}/careers` }
      ])
    ]
  }
};
