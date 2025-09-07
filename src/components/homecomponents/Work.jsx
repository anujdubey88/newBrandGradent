import React from 'react'
import img1 from "../../assets/portfolio/Olde-stories-1.jpg";
import img2 from "../../assets/portfolio/Brand-shoot.jpg";
import img3 from "../../assets/portfolio/jewellery.webp";
import img4 from "../../assets/portfolio/web.webp";
import { useProjectsContent } from '../../context/ContentContext';

export default function Work() {
  const projectsContent = useProjectsContent();
  
  // Add fallback values to prevent undefined errors
  const safeContent = projectsContent || {};
  const categories = safeContent.categories || {};
  
  // Map categories to images (maintain existing image assignments)
  const imageMap = {
    horizon: img4,
    esteeDesign: img2,
    catherineDeMeur: img3,
    monarch: img1,
  };

  return (
    <section className="section-home-work">
            <div className="line" />
            <div className="home-work-grid">
              <div
                id="w-node-_50ee90a0-ee06-6666-b1cb-1e598e4c8705-bb8fc4f0"
                className="home-work-grid-left"
              >
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <a
                        data-w-id="1402785e-5c27-0201-535d-7bd2a75a5166"
                        href={categories.horizon?.link || "/webdev"}
                        className="home-work-image-left-top w-inline-block"
                      >
                        <img
                          loading="lazy"
                          alt={categories.horizon?.title || "Horizon"}
                          src={imageMap.horizon}
                          sizes="(max-width: 767px) 100vw, 50vw"
                          // srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy-p-1600.jpg 1600w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy.jpg 1799w"
                          className="image-cover-link"
                          style={{
                            transform:
                              "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                            transformStyle: "preserve-3d",
                          }}
                        />
                        <div className="overlay">
                          <button className="view-button">View</button>
                        </div>
                        <div
                          data-w-id="1402785e-5c27-0201-535d-7bd2a75a5168"
                          className="project-preview-content"
                          style={{
                            transform:
                              "translate3d(0px, 101%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                            transformStyle: "preserve-3d",
                          }}
                        >
                          <div className="line" />
                          <div className="project-preview-content-grid">
                            <div className="text-meta">Horizon</div>
                            <div className="icon-1x1-xxsmall w-embed">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                width={16}
                                height={16}
                              >
                                <path fill="none" d="M0 0h24v24H0z" />
                                <path d="M16.004 9.414l-8.607 8.607-1.414-1.414L14.589 8H7.004V6h11v11h-2V9.414z" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="home-work-grid-left-bottom">
                  <div className="line" />
                  <div className="home-work-grid-left-bottom-grid">
                    <div
                      id="w-node-e8fb23a3-12fd-07cd-5e53-ed626aa0525a-bb8fc4f0"
                      className="w-dyn-list"
                    >
                      <div role="list" className="w-dyn-items">
                        <div role="listitem" className="w-dyn-item">
                          <a
                            href={categories.esteeDesign?.link || "/brand"}
                            className="home-work-image-left-bottom w-inline-block"
                          >
                            <img
                              loading="lazy"
                              alt={categories.esteeDesign?.title || "Estee Design"}
                              src={imageMap.esteeDesign}
                              sizes="(max-width: 479px) 100vw, (max-width: 767px) 50vw, 25vw"
                              // srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01.jpg 1600w"
                              className="image-cover-link"
                              style={{
                                transform:
                                  "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                                transformStyle: "preserve-3d",
                              }}
                            />
                            <div className="overlay">
                          <button className="view-button">View</button>
                        </div>
                            <div
                              className="project-preview-content"
                              style={{
                                transform:
                                  "translate3d(0px, 101%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                                transformStyle: "preserve-3d",
                              }}
                            >
                              <div className="line" />
                              <div className="project-preview-content-grid">
                                <div className="text-meta">{categories.esteeDesign?.title || "Estee Design"}</div>
                                <div className="icon-1x1-xxsmall w-embed">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    width={16}
                                    height={16}
                                  >
                                    <path fill="none" d="M0 0h24v24H0z" />
                                    <path d="M16.004 9.414l-8.607 8.607-1.414-1.414L14.589 8H7.004V6h11v11h-2V9.414z" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="line-vertical hide-mobile-portrait" />
                    <div className="line show-mobile-portrait" />
                    <div
                      id="w-node-_46c31e49-272b-869b-77be-f7967c38b214-bb8fc4f0"
                      className="w-dyn-list"
                    >
                      <div role="list" className="w-dyn-items">
                        <div role="listitem" className="w-dyn-item">
                          <a
                            href={categories.catherineDeMeur?.link || "/jewellery"}
                            className="home-work-image-left-bottom w-inline-block"
                          >
                            <img
                              loading="lazy"
                              alt={categories.catherineDeMeur?.title || "Catherine De Meur"}
                              src={imageMap.catherineDeMeur}
                              sizes="(max-width: 479px) 100vw, (max-width: 767px) 50vw, 25vw"
                              // srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA.jpg 1400w"
                              className="image-cover-link"
                              style={{
                                transform:
                                  "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                                transformStyle: "preserve-3d",
                              }}
                            />
                            <div className="overlay">
                          <button className="view-button">View</button>
                        </div>
                            <div
                              className="project-preview-content"
                              style={{
                                transform:
                                  "translate3d(0px, 101%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                                transformStyle: "preserve-3d",
                              }}
                            >
                              <div className="line" />
                              <div className="project-preview-content-grid">
                                <div className="text-meta">
                                  {categories.catherineDeMeur?.title || "Catherine De Meur"}
                                </div>
                                <div className="icon-1x1-xxsmall w-embed">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    width={16}
                                    height={16}
                                  >
                                    <path fill="none" d="M0 0h24v24H0z" />
                                    <path d="M16.004 9.414l-8.607 8.607-1.414-1.414L14.589 8H7.004V6h11v11h-2V9.414z" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line-vertical hide-mobile-landscape" />
              <div className="line show-mobile-landscape" />
              <div
                id="w-node-_0e36b3ac-2a6a-38fd-b0e1-526b1f6be4fc-bb8fc4f0"
                className="w-dyn-list"
              >
                <div role="list" className="w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <a
                      data-w-id="15b23b49-a66a-8694-ae7b-ea847d74047d"
                      href={categories.monarch?.link || "/oldStories"}
                      className="home-work-image-right w-inline-block"
                    >
                      <img
                        loading="lazy"
                        alt={categories.monarch?.title || "Monarch"}
                        src={imageMap.monarch}
                        sizes="(max-width: 767px) 100vw, 50vw"
                        // srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af6a3abc1384117ad7e302_A-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af6a3abc1384117ad7e302_A-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af6a3abc1384117ad7e302_A.jpg 1051w"
                        className="image-cover-link"
                        style={{
                          transform:
                            "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d",
                        }}
                      />
                      <div className="overlay">
                          <button className="view-button">View</button>
                      </div>
                      <div
                        data-w-id="91a2e5dc-8f5c-c092-29a3-8e684f11606a"
                        className="project-preview-content"
                        style={{
                          transform:
                            "translate3d(0px, 101%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d",
                        }}
                      >
                        <div className="line" />
                        <div className="project-preview-content-grid">
                          <div className="text-meta">{categories.monarch?.title || "Monarch"}</div>
                          <div className="icon-1x1-xxsmall w-embed">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                              width={16}
                              height={16}
                            >
                              <path fill="none" d="M0 0h24v24H0z" />
                              <path d="M16.004 9.414l-8.607 8.607-1.414-1.414L14.589 8H7.004V6h11v11h-2V9.414z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
  )
}
