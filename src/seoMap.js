import { videos } from "./Data/videos.js";

const videoSeoEntries = Object.fromEntries(
  videos.map((v) => [
    `/videos/${v.slug}`,
    {
      title: v.title,
      description: v.description,
    },
  ])
);

export const seoMap = {
  "/": {
    title: "Future Foundation School & College | Premier School Network",
    description:
      "Future Foundation School & College offers premier Montessori to College education across 70+ campuses in Pakistan, inspiring excellence and values.",
  },
  "/chairman-message": {
    title: "Chairman's Message | Future Foundation Schools",
    description:
      "Read Chairman Rana Sohail Ahmed's vision on mentoring critical thinkers and building purposeful futures at Future Foundation Schools.",
  },
  "/principal-message": {
    title: "Director's Message | Future Foundation Schools",
    description:
      "Discover the Director's perspective on holistic student growth, academic distinction, and integrity-led leadership.",
  },
  "/philosophy": {
    title: "Educational Philosophy & Co-Director's Vision | Future Foundation Schools",
    description:
      "Gain insight into the Co-Director's educational philosophy centering on compassion, innovation, and student achievement.",
  },
  "/montessori-wing": {
    title: "Montessori Wing | Future Foundation Schools",
    description:
      "Nurture early childhood curiosity and self-reliance in the Montessori and Preschool wings of Future Foundation Schools.",
  },
  "/digital-education": {
    title: "Digital Education | Future Foundation Schools",
    description:
      "See how digital classrooms and smart board technology enhance interactive learning across Future Foundation Schools.",
  },
  "/ai-robotics": {
    title: "AI & Robotics | Future Foundation Schools",
    description:
      "Prepare young learners for tomorrow with hands-on artificial intelligence, robotics kits, and foundational coding skills.",
  },
  "/steam": {
    title: "STEAM Education | Future Foundation Schools",
    description:
      "Connect science, technology, engineering, arts, and mathematics through experiential STEAM projects and problem solving.",
  },
  "/competency-based-education": {
    title: "Competency-Based Education | Future Foundation Schools",
    description:
      "Focus on real-world mastery and individual progress through student-centered competency-based education.",
  },
  "/personality-development": {
    title: "Personality Development | Future Foundation Schools",
    description:
      "Cultivate confidence, public speaking, emotional intelligence, and leadership habits in every young learner.",
  },
  "/character-building": {
    title: "Character Building | Future Foundation Schools",
    description:
      "Instill honesty, civic responsibility, empathy, and Islamic ethical values through our structured character curriculum.",
  },
  "/quran-o-seerat": {
    title: "Qur'an & Seerat | Future Foundation Schools",
    description:
      "Study Nazra Qur'an, Tajweed, and the noble Seerat-un-Nabi (PBUH) integrated daily into the school curriculum.",
  },
  "/outdoor-educational-trips": {
    title: "Outdoor Educational Trips | Future Foundation Schools",
    description:
      "Expand learning beyond the classroom with guided educational excursions, teamwork camps, and nature exploration.",
  },
  "/physical-development": {
    title: "Physical Development | Future Foundation Schools",
    description:
      "Promote physical fitness, healthy habits, sportsmanship, and coordination through active school athletics.",
  },
  "/intellectual-development": {
    title: "Talent Hunt | Future Foundation Schools",
    description:
      "Identify and nurture diverse intelligences, creative talents, and academic strengths through the Talent Hunt program.",
  },
  "/admission-process": {
    title: "Admission Process | Future Foundation Schools",
    description:
      "Review admission criteria, registration steps, age guidelines, and required documentation for enrollment.",
  },
  "/disipline+code-of-dress": {
    title: "Dress Code | Future Foundation Schools",
    description:
      "Access approved seasonal uniform specifications, grooming standards, and student discipline policies.",
  },
  "/lms": {
    title: "Smart Classrooms & LMS | Future Foundation Schools",
    description:
      "Explore modern educational technology, smart learning platforms, and digital tools supporting classroom engagement.",
  },
  "/facilities": {
    title: "Campus Facilities & Learning Environment | Future Foundation Schools",
    description:
      "Explore comprehensive curriculum pillars combining modern academics, holistic activities, and character development.",
  },
  "/franchise-offer": {
    title: "Salient Features & Franchise Network | Future Foundation Schools",
    description:
      "Discover distinctive advantages including spoken English, cursive handwriting, and Khat-e-Nastaleeq mastery.",
  },
  "/franchise-model": {
    title: "School Network | Future Foundation Schools",
    description:
      "Learn about the school franchise network model, standardized campus support, and educational partnership opportunities.",
  },
  "/our-campuses": {
    title: "Our Campuses | Future Foundation Schools",
    description:
      "Locate Future Foundation School campuses across Pakistan, serving thousands of students with quality education.",
  },
  "/contact-us": {
    title: "Contact Head Office | Future Foundation School & College",
    description:
      "Connect with the Head Office team in Rawalpindi for general inquiries, admissions guidance, or school visits.",
  },
  "/admissionnow": {
    title: "Admissions Open 2026-2027 | Future Foundation School & College",
    description:
      "Apply for admissions from Play Group to F.Sc. and begin your child's educational journey with Future Foundation Schools.",
  },
  "/videos": {
    title: "School Videos & Event Highlights | Future Foundation School",
    description:
      "Watch videos from Future Foundation School & College: annual sports day, prize distribution, model exhibitions, Talent Hunt and student activities in Pakistan.",
  },
  "/videos/our-school": {
    title: "Campus Video Tour | Future Foundation School & College",
    description:
      "Watch an authentic video tour of campus life, modern classrooms, robotics labs, and student activities across Future Foundation School & College campuses in Pakistan.",
  },
  ...videoSeoEntries,
  "/careers": {
    title: "Careers & Staff Job Application | Future Foundation School & College",
    description:
      "Apply online for teaching, Montessori, STEM, AI & robotics, and campus leadership staff jobs across 70+ campuses of Future Foundation School & College.",
  },
};
