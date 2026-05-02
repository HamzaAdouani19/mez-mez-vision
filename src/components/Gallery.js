import React, { useState } from "react";
import { projects, videos, categories } from "./projects";
import { useI18n } from "../i18n";

export default function PortfolioGallery() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { t } = useI18n();

  // Filter by type
  const photoProjects = projects.filter((p) => p.type === "image");
  const videoProjectsAll = Object.values(videos).flat();

  const categoryList = [
    { id: "all", label: t("gallery.all") },
    ...categories.map((category) => ({
      ...category,
      label: t(`categories.${category.id}`),
    })),
  ];

  const displayedVideos =
    selectedCategory === "all"
      ? videoProjectsAll
      : videos[selectedCategory] || [];

  const openVideoOrSelect = (project) => {
    if (project.videoLink) {
      window.open(project.videoLink, "_blank");
      return;
    }
    setSelectedProject(project);
  };

  return (
    <div id="gallery" className="gallery-container">
      <h2 className="gallery-title">{t("gallery.title")}</h2>


      <div className="gallery-row">
        <div
          className="gallery-track"
          style={{ "--item-count": photoProjects.length }}
        >
          {(function renderItems(list) {
            // Duplicate items to create a seamless loop
            return [...list, ...list].map((project, idx) => {
              const thumb = project.thumbnail || project.src;
              // use original id plus index to keep keys unique
              return (
                <div
                  key={`${project.id}-photo-${idx}`}
                  className="gallery-item photo-item"
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setSelectedProject(project)
                  }
                >
                  <img
                    src={thumb}
                    alt={project.title || "photo"}
                    className="gallery-thumb"
                  />
                  <div className="gallery-overlay">
                    <p>{project.title}</p>
                  </div>
                </div>
              );
            });
          })(photoProjects)}
        </div>
      </div>

      {/* VIDEOS ROW */}
      <div className="section-header" style={{ marginTop: 28 }}>
        <h3 className="section-title">{t("gallery.videos")}</h3>
      </div>

      {/* Category filter buttons */}
      <div className="video-filters" style={{ marginBottom: 12 }}>
        {categoryList.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`filter-btn ${selectedCategory === cat.id ? "is-active" : ""}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="gallery-row">
        <div
          className="gallery-track"
          style={{ "--item-count": displayedVideos.length }}
        >
          {(function renderItems(list) {
            return [...list, ...list].map((project, idx) => {
              const thumb = project.thumbnail || project.src;
              return (
                <div
                  key={`${project.id}-video-${idx}`}
                  className="gallery-item video-item"
                  onClick={() => openVideoOrSelect(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && openVideoOrSelect(project)
                  }
                >
                  <img
                    src={thumb}
                    alt={project.title || "video"}
                    className="gallery-thumb"
                  />
                  <div className="play-icon">▶</div>
                  <div className="gallery-overlay">
                    <p>{project.title}</p>
                    <small>{project.client}</small>
                  </div>
                </div>
              );
            });
          })(displayedVideos)}
        </div>
      </div>

      {/* MODAL (unchanged behavior) */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {selectedProject.type === "image" ? (
              <img
                src={selectedProject.src}
                alt={selectedProject.title}
                className="modal-media"
              />
            ) : (
              <video
                controls
                autoPlay
                className="modal-media"
                src={selectedProject.src}
              />
            )}

            <button
              className="close-btn"
              onClick={() => setSelectedProject(null)}
            >
              X
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
