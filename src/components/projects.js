import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useI18n } from "../i18n";

const defaultVideoThumbnail = "/images/dark.png";

// Video data provided by user (normalized)
export const videos = {
  contentCreation: [
    {
      id: "cc1",
      title: "MEZ MEZ VISION - SERIES",
      videoLink: "https://youtu.be/ePDgTgKR_kg?si=oSfq61iT0WqJ7Zrx",
      client: "KHALIL MEZDARI",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "cc2",
      title: "Ramadan vibes - SERIES",
      videoLink: "https://youtu.be/dZppD-x18qY?si=0JUZGn9G1MDCX48x",
      client: "FAYCEL CHAMAKH",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "cc3",
      title: "Ramadan vibes - SERIES",
      videoLink: "https://youtu.be/RYueWzh6YyA?si=u2Hy9R66BWaARIHr",
      client: "FAYCEL CHAMAKH",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "cc4",
      title: "ART SCHOOL PROJECT",
      videoLink:
        "https://www.instagram.com/reel/DD4a5_FN35X/?igsh=NnN4Zm8wMXo1ZGJl",
      client: "NABEUL'S ART SCHOOL",
      thumbnail: defaultVideoThumbnail,
    },
  ],
  corporateEvents: [
    {
      id: "ce1",
      title: "SHOWROOM OPENING",
      videoLink:
        "https://www.instagram.com/reel/DU0wbVqjZHT/?igsh=MWI5ZzI1dDhlZW50ag%3D%3D",
      client: "COBAM GROUP",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "ce2",
      title: "HILFSWERK COMPETITION",
      videoLink: "https://www.facebook.com/reel/1125418382759736",
      client: "EMBASSY OF AUSTRIA IN TUNISIA",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "ce3",
      title: "INTERVIEW",
      videoLink: "https://www.facebook.com/reel/1256697359570707",
      client: "Djerba Insolite",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "ce4",
      title: "CINEMA LAB RECAP",
      videoLink:
        "https://www.facebook.com/watch/?v=23940871452195899&rdid=lMX2UtTm4GLWqjIF",
      client: "CINEMA LAB OF TUNISIA",
      thumbnail: defaultVideoThumbnail,
    },
  ],
  podcasts: [
    {
      id: "pod1",
      title: "أن تولد من جديد - Podcast",
      videoLink: "https://www.youtube.com/watch?v=2MEUhWSN52o",
      client: "AH PRODUCTIONS",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "pod2",
      title: "أن تولد من جديد - Podcast",
      videoLink: "https://www.youtube.com/watch?v=gdHTyLxdMuA",
      client: "AH PRODUCTIONS",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "pod3",
      title: "أن تولد من جديد - Podcast",
      videoLink: "https://www.youtube.com/watch?v=YhFkduOztAk",
      client: "AH PRODUCTIONS",
      thumbnail: defaultVideoThumbnail,
    },
  ],
  films: [
    {
      id: "film1",
      title: "MANGHEER HRISSA - SHORT FILM",
      videoLink:
        "https://www.instagram.com/reel/DRKNZD4Cknm/?igsh=MmZkb3J3YzgyMzhy",
      client: "SAIF EDDINE LAHMAR",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "film2",
      title: "PLINY’SPATHS - SHORT FILM",
      videoLink:
        "https://www.instagram.com/reel/DEz9sLetK38/?igsh=MTFwYTlmdHh1emxpcA%3D%3D",
      client: "MAAIKE",
      thumbnail: defaultVideoThumbnail,
    },
  ],
  commercials: [
    {
      id: "com1",
      title: "ROKY SPOT",
      videoLink:
        "https://www.instagram.com/reel/C4OJ6uJo5bO/?igsh=MW1ibjBtZThrMm9vMA%3D%3D",
      client: "ROKY",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "com2",
      title: "POWDER SPOT",
      videoLink:
        "https://www.facebook.com/watch/?v=1123817331874361&rdid=G2Ap0R39kV1eDn8y",
      client: "LIBIKA POWDER",
      thumbnail: defaultVideoThumbnail,
    },
  ],
  events: [
    {
      id: "ev1",
      title: "SKY COFFEE OPENING",
      videoLink:
        "https://www.instagram.com/reel/DL24N3ZM3XJ/?igsh=cnd5dGVkbTJhazI0",
      client: "SKY COFFEE",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "ev2",
      title: "SANDY BEACH EVENT",
      videoLink:
        "https://www.linkedin.com/posts/khalil-mezdari-b19ba1316_a-glismpse-of-one-of-my-oldest-edits-activity-7439159766129598464-iEm_?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADPsI_cBnmINih1pu7Oxwo60Otu5Trkb8VY",
      client: "SANDY BEACH",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "ev3",
      title: "NIGHT PARTY",
      videoLink:
        "https://www.instagram.com/reel/DOq3ge7jB3F/?igsh=enVzdmowYTlrYjh2",
      client: "AHLEM DECO",
      thumbnail: defaultVideoThumbnail,
    },
    {
      id: "ev4",
      title: "NIGHT PARTY",
      videoLink:
        "https://www.instagram.com/reel/DOvAO4ljHrW/?igsh=N2Y4d25xYnZ1M21x",
      client: "FLAMINGO",
      thumbnail: defaultVideoThumbnail,
    },
  ],
};

// Photo projects for the gallery


// Flatten videos and normalize
export const normalizedVideos = Object.values(videos)
  .flat()
  .map((v) => ({
    id: v.id,
    type: "video",
    title: v.title,
    src: v.videoLink || v.src || "",
    thumbnail: v.thumbnail || v.coverImage || defaultVideoThumbnail,
    videoLink: v.videoLink || "",
    client: v.client || "",
  }));

export const projects = [ ...normalizedVideos];

export const categories = [
  { id: "contentCreation", label: "Content Creation" },
  { id: "corporateEvents", label: "Corporate Events" },
  { id: "podcasts", label: "Podcasts" },
  { id: "films", label: "Films" },
  { id: "commercials", label: "Commercials" },
  { id: "events", label: "Events" },
];

// Composant Projects (video showcase)
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("contentCreation");
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const { t } = useI18n();

  const categoryList = categories.map((category) => ({
    ...category,
    label: t(`categories.${category.id}`),
  }));

  const currentVideos = videos[activeCategory] || [];

  const activeVideo = currentVideos[activeVideoIndex] || null;

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setActiveVideoIndex(0);
  };

  const nextVideo = () => {
    if (currentVideos.length === 0) return;
    setActiveVideoIndex((prev) => (prev + 1) % currentVideos.length);
  };

  const previousVideo = () => {
    if (currentVideos.length === 0) return;
    setActiveVideoIndex(
      (prev) => (prev - 1 + currentVideos.length) % currentVideos.length,
    );
  };

  const goToVideo = (index) => {
    setActiveVideoIndex(index);
  };

  const openVideoLink = (link) => {
    if (link) window.open(link, "_blank");
  };

  const cardVariants = {
    enter: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.98,
    },
    center: { opacity: 1, scale: 1 },
    exit: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.98,
    },
  };

  return (
    <section id="projects" className="projects-showcase">
      <motion.div
        className="projects-shell"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Header */}
        <div className="projects-header">
          <div>
            <p className="projects-kicker">{t("projects.kicker")}</p>
            <h2 className="projects-title">{t("projects.title")}</h2>
          </div>

          {/* Category Buttons */}
          <div className="projects-filters">
            {categoryList.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`projects-filter-btn ${
                  activeCategory === category.id ? "is-active" : ""
                }`}
                onClick={() => handleCategoryChange(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Carousel */}
        <div className="projects-carousel">
          {activeVideo && (
            <AnimatePresence mode="wait">
              <motion.article
                key={`${activeCategory}-${activeVideoIndex}`}
                className="project-slide"
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="project-media-wrap">
                  <button
                    type="button"
                    className="video-cover-button"
                    onClick={() => openVideoLink(activeVideo.videoLink)}
                    aria-label={`${t("projects.play")} ${activeVideo.title}`}
                  >
                    <img
                      src={activeVideo.thumbnail}
                      alt={activeVideo.title}
                      className="project-media"
                    />
                    <div className="play-button-overlay">
                      <span className="play-icon">▶</span>
                    </div>
                  </button>

                  <div className="project-media-overlay">
                    <p className="project-year">{activeVideo.year}</p>
                  </div>
                </div>

                <div className="project-content">
                  <p className="project-role">{activeVideo.client}</p>
                  <h3 className="project-name">{activeVideo.title}</h3>
                  <p className="project-description">
                    {activeVideo.description}
                  </p>
                  <p className="project-category-badge">
                    📹{" "}
                    {categoryList.find((c) => c.id === activeCategory)?.label}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          )}

          {/* Controls */}
          {currentVideos.length > 0 && (
            <div className="projects-controls">
              <div className="projects-arrows">
                <button
                  type="button"
                  className="projects-arrow"
                  onClick={previousVideo}
                  aria-label="Previous video"
                  disabled={currentVideos.length <= 1}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="projects-arrow"
                  onClick={nextVideo}
                  aria-label="Next video"
                  disabled={currentVideos.length <= 1}
                >
                  →
                </button>
              </div>

              <div
                className="projects-pagination"
                aria-label="Video pagination"
              >
                {currentVideos.map((video, index) => (
                  <button
                    type="button"
                    key={video.id}
                    className={`projects-page-number ${
                      index === activeVideoIndex ? "is-active" : ""
                    }`}
                    onClick={() => goToVideo(index)}
                    aria-label={`${t("projects.pagination")} ${video.title}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </button>
                ))}
                <span className="projects-page-total">
                  /{String(currentVideos.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          )}

          {/* Empty State */}
          {currentVideos.length === 0 && (
            <div className="projects-empty">
              <p>{t("projects.empty")}</p>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
