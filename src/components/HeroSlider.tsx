import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slides = [
  {
    image: "/images/hero1.jpg",
    title: "Valle Sagrado",
    desc: "Territorio mistico de tradiciones ancestrales",
  },
  {
    image: "/images/hero2.jpg",
    title: "Dubai",
    desc: "Zamonaviy shahar va hashamatli osmono‘par binolar",
  },
  {
    image: "/images/hero3.jpg",
    title: "Paris",
    desc: "Muhabbat shahri va tarixiy arxitektura",
  },
  {
    image: "/images/hero4.jpg",
    title: "Istanbul",
    desc: "Sharq va G‘arb tutashgan noyob shahar",
  },
  {
    image: "/images/hero5.jpg",
    title: "Maldives",
    desc: "Tiniq dengiz, oq qumlar va oromgohlar",
  },
  {
    image: "/images/hero6.jpg",
    title: "Switzerland",
    desc: "Tog‘lar, tabiat va sokin manzaralar",
  },
];

const HEADER_HEIGHT = 114;

const HeroSlider = () => {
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
                  Biz bilan chet el mamlakatlariga sayohat qiling
                </p>

                <h1 style={{ maxWidth: 900 }}>
                  Dunyo bilan sayohat faqat safar emas — bu yangi hissiyotlar
                </h1>

                <p style={{ maxWidth: 750, opacity: 0.85 }}>
                  Biz sizni orzularingizdagi sayohat sari yetaklaymiz.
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
                    ⭐ <strong>4.9/5</strong> Reyting
                  </div>

                  <div
                    style={{
                      background: "rgba(0,0,0,0.35)",
                      backdropFilter: "blur(8px)",
                      padding: "12px 22px",
                      borderRadius: 14,
                    }}
                  >
                    👥 10,000+ Sayohatchilar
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
                    Davlatlarni tanlang
                  </button>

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
                    Batafsil
                  </button>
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
                  {slide.title}
                </h4>

                <p style={{ fontSize: 16, opacity: 0.9 }}>
                  {slide.desc}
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
