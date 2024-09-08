import React from "react";
import { Link } from "react-router-dom";

const pages = [
  "Olde-Stories",
  "Jeweelery Shoot",
  "Brand Shoot",
  "Web Design",
  "Web Development",
  "Banners",
];

export default function Projects() {
  return (
    <>
      {/* saved from url=(0037)https://www.thedesignify.com/projects */}
      {/* <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
    <style
      dangerouslySetInnerHTML={{
        __html: '.wf-force-outline-none[tabindex="-1"]:focus{outline:none;}'
      }}
    />
    <title>Projects</title>
    <meta content="Projects" property="og:title" />
    <meta content="Projects" property="twitter:title" />
    <meta content="width=device-width, initial-scale=1" name="viewport" />
    <meta content="Webflow" name="generator" />
    <link
      href="./Projects_files/thedesignifytest.webflow.f45de37fb.css"
      rel="stylesheet"
      type="text/css"
    />
    <style
      dangerouslySetInnerHTML={{
        __html:
          '@media (min-width:992px) {html.w-mod-js:not(.w-mod-ix) [data-w-id="59236c15-aec4-1e9e-9bb6-aa003109f2e8"] {-webkit-transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);}}'
      }}
    />
    <link href="https://fonts.googleapis.com/" rel="preconnect" />
    <link
      href="https://fonts.gstatic.com/"
      rel="preconnect"
      crossOrigin="anonymous"
    />
    <link rel="stylesheet" href="./Projects_files/css" media="all" />
    <link
      href="https://cdn.prod.website-files.com/6567e8442f8754395539c6a9/6567e8442f8754395539c702_favicon.png"
      rel="shortcut icon"
      type="image/x-icon"
    />
    <link
      href="https://cdn.prod.website-files.com/6567e8442f8754395539c6a9/6567e8442f8754395539c701_webclip.png"
      rel="apple-touch-icon"
    /> */}
      {/* Please keep this css code to improve the font quality*/}
      <style
        dangerouslySetInnerHTML={{
          __html:
            "\n  * {\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n",
        }}
      />
      <div id="page" className="page-wrapper">
        <div className="global-styles w-embed">
          <style
            dangerouslySetInnerHTML={{
              __html:
                "\n\n/* Snippet gets rid of top margin on first element in any rich text*/\n.w-richtext>:first-child {\n\tmargin-top: 0;\n}\n\n/* Snippet gets rid of bottom margin on last element in any rich text*/\n.w-richtext>:last-child, .w-richtext ol li:last-child, .w-richtext ul li:last-child {\n\tmargin-bottom: 0;\n}\n\n/*\n * Cursor\n */\n\n.cursor-wrapper {\n\tpointer-events: none;\n}\n\n/*\n * Reset buttons, and links styles\n */\n \na {\n\tcolor: inherit;\n\ttext-decoration: inherit;\n\tfont-size: inherit;\n}\n\n/*\n * Blog, Shop Border Fix\n */\n\n@media (min-width: 992px) {\n\t\n  .blog-post:nth-child(3n),\n  .shop-product:nth-child(3n),\n  .home-news-post:nth-child (4),\n  .post-related-post:nth-child (4) {\n    border-right: none;\n  }\n\n}\n\n/*\n * Marquee Stroke\n */\n\n.marquee-heading.outline {\n\t-webkit-text-stroke: 1px #242424;\n\ttext-stroke: 1px #242424;\n}\n\n\n",
            }}
          />
        </div>
        <div className="cursor-wrapper">
          <div
            className="cursor"
            style={{
              transform:
                "translate3d(5.542vw, 49.993vh, 0px) scale3d(0, 0, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
              transformStyle: "preserve-3d",
              display: "flex",
            }}
          >
            <div className="cursor-text view" style={{ display: "block" }}>
              View
            </div>
          </div>
        </div>
        <main className="main-wrapper">
          <section className="section-projects-hero">
            <div className="margin-bottom margin-small">
              <h1 className="heading-large">Projects</h1>
            </div>
            <div className="max-width-large">
              <div className="text-size-large">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt.
              </div>
            </div>
          </section>
          <section className="section-projects-categories">
            <div className="line" />
            <div className="projects-categories-grid">
              <div className="padding-small">
                <div className="text-meta">categories</div>
              </div>
              <div className="line show-mobile-portrait" />
              <div className="w-dyn-list">
                <div
                  role="list"
                  className="projects-categories-list w-dyn-items"
                >
                  {pages.map((page, idx) => {
                    return (
                      <>
                        <div
                          role="listitem"
                          className="projects-categories-item w-dyn-item"
                        >
                          <Link>
                            <div className="text-meta">{page}</div>
                          </Link>
                        </div>
                      </>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="line" />
          </section>
          <section className="section-projects-work">
            <div
              id="w-node-_59236c15-aec4-1e9e-9bb6-aa003109f2e3-bb8fc514"
              className="w-dyn-list"
            >
              <div role="list" className="projects-work-grid w-dyn-items">
                <div role="listitem" className="projects-work-item w-dyn-item">
                  <a
                    data-w-id="59236c15-aec4-1e9e-9bb6-aa003109f2e6"
                    href="https://www.thedesignify.com/project/monarch"
                    className="projects-work-item-image-wrapper w-inline-block"
                  >
                    <img
                      loading="lazy"
                      alt="Monarch"
                      src="./Projects_files/65af6a3abc1384117ad7e302_A.jpg"
                      sizes="(max-width: 767px) 100vw, 50vw"
                      srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af6a3abc1384117ad7e302_A-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af6a3abc1384117ad7e302_A-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af6a3abc1384117ad7e302_A.jpg 1051w"
                      className="image-cover-link"
                      style={{
                        transform:
                          "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                        transformStyle: "preserve-3d",
                      }}
                    />
                    <div
                      data-w-id="59236c15-aec4-1e9e-9bb6-aa003109f2e8"
                      className="project-preview-content"
                      style={{
                        transform:
                          "translate3d(0px, 101%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <div className="line" />
                      <div className="project-preview-content-grid">
                        <div className="text-meta">Monarch</div>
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
                <div role="listitem" className="projects-work-item w-dyn-item">
                  <a
                    data-w-id="59236c15-aec4-1e9e-9bb6-aa003109f2e6"
                    href="https://www.thedesignify.com/project/horizon"
                    className="projects-work-item-image-wrapper w-inline-block"
                  >
                    <img
                      loading="lazy"
                      alt="Horizon"
                      src="./Projects_files/65b046475e6aa41bed2fb8f2_A.jpg"
                      sizes="(max-width: 767px) 100vw, 50vw"
                      srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b046475e6aa41bed2fb8f2_A-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b046475e6aa41bed2fb8f2_A-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b046475e6aa41bed2fb8f2_A.jpg 900w"
                      className="image-cover-link"
                      style={{
                        transform:
                          "translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                        transformStyle: "preserve-3d",
                      }}
                    />
                    <div
                      data-w-id="59236c15-aec4-1e9e-9bb6-aa003109f2e8"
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
                <div role="listitem" className="projects-work-item w-dyn-item">
                  <a
                    data-w-id="59236c15-aec4-1e9e-9bb6-aa003109f2e6"
                    href="https://www.thedesignify.com/project/estee-design"
                    className="projects-work-item-image-wrapper w-inline-block"
                  >
                    <img
                      loading="lazy"
                      alt="Estee Design"
                      src="./Projects_files/65b063704237db77d13cd92f_Untitled-2_01.jpg"
                      sizes="(max-width: 767px) 100vw, 50vw"
                      srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01.jpg 1600w"
                      className="image-cover-link"
                      style={{
                        transform:
                          "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                        transformStyle: "preserve-3d",
                      }}
                    />
                    <div
                      data-w-id="59236c15-aec4-1e9e-9bb6-aa003109f2e8"
                      className="project-preview-content"
                      style={{
                        transform:
                          "translate3d(0px, 101%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <div className="line" />
                      <div className="project-preview-content-grid">
                        <div className="text-meta">Estee Design</div>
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
                <div role="listitem" className="projects-work-item w-dyn-item">
                  <a
                    data-w-id="59236c15-aec4-1e9e-9bb6-aa003109f2e6"
                    href="https://www.thedesignify.com/project/catherinedemeur"
                    className="projects-work-item-image-wrapper w-inline-block"
                  >
                    <img
                      loading="lazy"
                      alt="Catherine De Meur"
                      src="./Projects_files/65af9fb0d290774261e400f3_AA.jpg"
                      sizes="(max-width: 767px) 100vw, 50vw"
                      srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA.jpg 1400w"
                      className="image-cover-link"
                      style={{
                        transform:
                          "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                        transformStyle: "preserve-3d",
                      }}
                    />
                    <div
                      data-w-id="59236c15-aec4-1e9e-9bb6-aa003109f2e8"
                      className="project-preview-content"
                      style={{
                        transform:
                          "translate3d(0px, 101%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <div className="line" />
                      <div className="project-preview-content-grid">
                        <div className="text-meta">Catherine De Meur</div>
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
          </section>
          <div className="banner-circle-wrapper">
            <a
              href="https://thedesignify.com/shop"
              className="banner-circle w-inline-block"
            >
              <img
                src="./Projects_files/65743fad7d7f5fa4e9589e1d_Sale Banner.svg"
                loading="lazy"
                alt=""
                className="banner-circle-image"
                style={{
                  willChange: "transform",
                  transform:
                    "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                  transformStyle: "preserve-3d",
                }}
              />
            </a>
          </div>
        </main>
        <div className="footer">
          <div className="line" />
          <div className="footer-grid">
            <div
              id="w-node-_010eb94e-e537-e275-f514-c9f83fd6c0e6-3fd6c0e0"
              className="footer-grid-left"
            >
              <div className="margin-bottom margin-small">
                <a
                  href="https://www.thedesignify.com/"
                  className="w-inline-block"
                >
                  <img
                    src="./Projects_files/6576d38ff6d7ce6fc8c0c996_9.svg"
                    loading="lazy"
                    width={100}
                    height="Auto"
                    alt=""
                  />
                </a>
              </div>
              <div className="text-meta">
                <a href="https://www.realestate.com.au/sold/property-apartment-sa-tonsley-139798203">
                  32 Henry Street, Tonsley, SA 5042 (Australia)
                </a>
              </div>
            </div>
            <div
              id="w-node-_78301d62-dfb8-6537-ebe3-084914edf9f2-3fd6c0e0"
              className="line-vertical hide-tablet"
            />
            <div className="line show-tablet" />
            <div
              id="w-node-c35cdd37-f86c-075b-5122-1da3e62177e6-3fd6c0e0"
              className="footer-grid-right"
            >
              <div
                id="w-node-_3a79508e-f5b8-ff9f-a3ef-280fbd528fd4-3fd6c0e0"
                className="footer-grid-right-inner"
              >
                <div
                  id="w-node-_010eb94e-e537-e275-f514-c9f83fd6c0e8-3fd6c0e0"
                  className="footer-column"
                >
                  <div className="nav">
                    <div className="margin-top margin-small">
                      <a
                        href="https://www.thedesignify.com/contact"
                        className="button primary large w-inline-block"
                      >
                        <div className="button-inner">
                          <div
                            className="button-inner-text"
                            style={{
                              transform:
                                "translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                              transformStyle: "preserve-3d",
                            }}
                          >
                            Start Project
                          </div>
                          <div
                            className="button-inner-text-hover"
                            style={{
                              transform:
                                "translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                              transformStyle: "preserve-3d",
                            }}
                          >
                            Start Project
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="line" />
          <div className="footer-bottom">
            <div className="footer-bottom-left">
              <div className="text-meta">
                © 2024 Thedesignify. All rights reserved
              </div>
            </div>
            <div className="line show-tablet" />
            <div className="footer-bottom-nav">
              <div className="line-vertical hide-tablet" />
              <a
                href="https://www.instagram.com/thedesignify/"
                target="_blank"
                className="footer-bottom-nav-item w-inline-block"
              >
                <div className="text-meta">Instagram</div>
              </a>
              <div className="line-vertical hide-mobile-portrait" />
              <div className="line show-mobile-portrait" />
              <a
                href="https://www.facebook.com/TheDesignify/"
                className="footer-bottom-nav-item w-inline-block"
              >
                <div className="text-meta">facebook</div>
              </a>
              <div className="line-vertical hide-mobile-portrait" />
              <div className="line show-mobile-portrait" />
              <a
                href="https://www.behance.net/TheDesignifyTeam"
                target="_blank"
                className="footer-bottom-nav-item w-inline-block"
              >
                <div className="text-meta">Behance</div>
              </a>
              <div className="line-vertical hide-mobile-portrait" />
              <div className="line show-mobile-portrait" />
              <a
                href="https://dribbble.com/the-designify"
                target="_blank"
                className="footer-bottom-nav-item w-inline-block"
              >
                <div className="text-meta">Dribbble</div>
              </a>
              <div className="line-vertical hide-mobile-portrait" />
              <div className="line show-mobile-portrait" />
              <a
                href="https://www.thedesignify.com/projects#page"
                className="footer-bottom-nav-item primary w-inline-block w--current"
              >
                <div className="icon-1x1-xxsmall w-embed">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    width={16}
                    height={16}
                  >
                    <path fill="none" d="M0 0h24v24H0z" />
                    <path d="M13 7.828V20h-2V7.828l-5.364 5.364-1.414-1.414L12 4l7.778 7.778-1.414 1.414L13 7.828z" />
                  </svg>
                </div>
              </a>
            </div>
          </div>
          <div className="line" />
        </div>
      </div>
    </>
  );
}
