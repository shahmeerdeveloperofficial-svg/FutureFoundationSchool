import { useEffect } from "react";
import { useLocation } from "react-router";
import { CustomNavbar } from "../Navbar/Index";
import { Footer } from "../Footer/Index";
import { AdmissionPopup } from "../Components/AdmissionPopup/Index";
import { seoMap } from "../seoMap.js";

export const Layout = (props) => {
  const location = useLocation();

  useEffect(() => {
    const seo = seoMap[location.pathname] ?? {
      title: "Future Foundation School & College | Premier School Network",
      description:
        "Future Foundation School & College offers premier Montessori to College education across 70+ campuses in Pakistan, inspiring excellence and values.",
    };

    document.title = seo.title;

    const setMeta = (name, content) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = name;
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    const setPropertyMeta = (property, content) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", property);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    setMeta("description", seo.description);
    setMeta("title", seo.title);
    setPropertyMeta("og:title", seo.title);
    setPropertyMeta("og:description", seo.description);
    setPropertyMeta("twitter:title", seo.title);
    setPropertyMeta("twitter:description", seo.description);

    // Dynamic Self-Referencing Canonical URL
    const canonicalHref = `https://futurefoundationschool.edu.pk${location.pathname === "/" ? "/" : location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalHref);

    setPropertyMeta("og:url", canonicalHref);
    setPropertyMeta("twitter:url", canonicalHref);
  }, [location.pathname]);

  useEffect(() => {
    const whatsappHref = "https://wa.me/923707503109";
    document
      .querySelectorAll('a[href="https://wa.me/92510000007"]')
      .forEach((link) => {
        link.setAttribute("href", whatsappHref);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noreferrer");
        link.setAttribute("aria-label", "Chat on WhatsApp");
      });
  }, [location.pathname]);

  return (
    <div className={props.class}>
      <CustomNavbar />
      <AdmissionPopup />
      {props.children}
      <Footer />
    </div>
  );
};
