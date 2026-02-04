import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import useTranslations from "../useTranslations";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slides = [
  {
    image: "/images/hero1.jpg",
    titleKey: "slide_valley_title",
    descKey: "slide_valley_desc",
  },
  {
    image: "/images/hero2.jpg",
    titleKey: "slide_dubai_title",
    descKey: "slide_dubai_desc",
  },
  {
    image: "/images/hero3.jpg",
    titleKey: "slide_paris_title",
    descKey: "slide_paris_desc",
  },
  {
    image: "/images/hero4.jpg",
    titleKey: "slide_istanbul_title",
    descKey: "slide_istanbul_desc",
  },
  {
    image: "/images/hero5.jpg",
    titleKey: "slide_maldives_title",
    descKey: "slide_maldives_desc",
  },
  {
    image: "/images/hero6.jpg",
    titleKey: "slide_switzerland_title",
    descKey: "slide_switzerland_desc",
  },
];

const HEADER_HEIGHT = 114;

const HeroSlider = () => {
  const lang = localStorage.getItem("lang") || "uz";
  const t = useTranslations(lang);

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: `calc(100vh - ${HEADER_HEIGHT}px)`,
        overflow: "hidden",
      }}
    >
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        effect="fade"
        pagination={{ clickable: true, el: ".hero-pagination" }}
        style={{ width: "100%", height: "100%" }}
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* OVERLAY */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.55))",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  color: "#fff",
                  padding: 20,
                }}
              >
                <p style={{ opacity: 0.85 }}>
                  {t("heroTop")}
                </p>

                <h1 style={{ maxWidth: 900 }}>
                  {t("heroTitle")}
                </h1>

                <p style={{ maxWidth: 750, opacity: 0.85 }}>
                  {t("heroSub")}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    marginTop: 24,
                    marginBottom: 28,
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(0,0,0,0.35)",
                      backdropFilter: "blur(8px)",
                      padding: "12px 22px",
                      borderRadius: 14,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    ⭐ <strong>4.9/5</strong> {t("rating")}
                  </div>

                  <div
                    style={{
                      background: "rgba(0,0,0,0.35)",
                      backdropFilter: "blur(8px)",
                      padding: "12px 22px",
                      borderRadius: 14,
                    }}
                  >
                    👥 10,000+ {t("travelers")}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}
                >
                  <Link to="/paketlar" style={{ textDecoration: "none" }}>
                    <button
                      style={{
                        background: "#e11d48",
                        color: "#fff",
                        padding: "12px 30px",
                        borderRadius: 10,
                        border: "none",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {t("chooseCountry")}
                    </button>
                  </Link>

                  <Link to="/litsenziyalar" style={{ textDecoration: "none" }}>
                    <button
                      style={{
                        background: "transparent",
                        color: "#fff",
                        padding: "12px 30px",
                        borderRadius: 10,
                        border: "1px solid #fff",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {t("details")}
                    </button>
                  </Link>
                </div>
              </div>

              {/* LOCATION CARD */}
              <div
                style={{
                  position: "absolute",
                  left: 30,
                  bottom: 40,
                  background: "rgba(0,0,0,0.45)",
                  backdropFilter: "blur(10px)",
                  padding: "20px 24px",
                  borderRadius: 18,
                  color: "#fff",
                  maxWidth: 340,
                }}
              >
                <h4
                  style={{
                    color: "#facc15",
                    marginBottom: 6,
                    fontSize: 22,
                    fontWeight: 600,
                  }}
                >
                  {t(slide.titleKey)}
                </h4>

                <p style={{ fontSize: 16, opacity: 0.9 }}>
                  {t(slide.descKey)}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}

        <div className="hero-pagination" />
      </Swiper>
    </section>
  );
};

export default HeroSlider;
