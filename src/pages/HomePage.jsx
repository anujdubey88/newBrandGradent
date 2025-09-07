import React from "react";
import "../App.css";
import { useEffect, useState } from "react";
import "./homepage.css";
import Logoslider from "../components/homecomponents/Logoslider";
import Service from "../components/homecomponents/Service";
import Process from "../components/homecomponents/Process";
import Work from "../components/homecomponents/Work";
import About from "../components/homecomponents/About";
import { useHomepageContent } from "../context/ContentContext";

export default function HomePage() {
  const [scrollPosition, setScrollPosition] = useState(0);
  // const [slider, setSlider] = useState(0);

  // Get dynamic content from ContentContext
  const homepageContent = useHomepageContent();

  const handleScroll = () => {
    const position = window.scrollY;
    setScrollPosition(position);
  };

  // useEffect(() => { 
  //   if (slider <= -2600) setSlider(0);
  //     setSlider((slider - 1)%2600);
  // }, [slider]);

  // setInterval(() => {
  //     if (slider === -2600) setSlider(0);
  //     setSlider(slider - 10);
  //   }, 100);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <>
      <link
        href="./BrandGradient - Webflow Ecommerce Website Template_files/BrandGradient.webflow.f45de37fb.css"
        rel="stylesheet"
        type="text/css"
      />
      <style
        dangerouslySetInnerHTML={{
          __html:
            '@media (min-width:992px) {html.w-mod-js:not(.w-mod-ix) [data-w-id="1402785e-5c27-0201-535d-7bd2a75a5168"] {-webkit-transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);}html.w-mod-js:not(.w-mod-ix) [data-w-id="91a2e5dc-8f5c-c092-29a3-8e684f11606a"] {-webkit-transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, 101%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);}html.w-mod-js:not(.w-mod-ix) [data-w-id="7e3dd3b7-19fd-db9f-a2a1-6db6692c740c"] {-webkit-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);}}@media (max-width:991px) and (min-width:768px) {html.w-mod-js:not(.w-mod-ix) [data-w-id="7e3dd3b7-19fd-db9f-a2a1-6db6692c740c"] {-webkit-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);}}@media (max-width:767px) and (min-width:480px) {html.w-mod-js:not(.w-mod-ix) [data-w-id="7e3dd3b7-19fd-db9f-a2a1-6db6692c740c"] {-webkit-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);}}@media (max-width:479px) {html.w-mod-js:not(.w-mod-ix) [data-w-id="7e3dd3b7-19fd-db9f-a2a1-6db6692c740c"] {-webkit-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);}}',
        }}
      />
      <link href="https://fonts.googleapis.com/" rel="preconnect" />
      <link
        href="https://fonts.gstatic.com/"
        rel="preconnect"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="./Skøld - Webflow Ecommerce Website Template_files/css"
        media="all"
      />
      <link
        href="https://cdn.prod.website-files.com/6567e8442f8754395539c6a9/6567e8442f8754395539c702_favicon.png"
        rel="shortcut icon"
        type="image/x-icon"
      />
      <link
        href="https://cdn.prod.website-files.com/6567e8442f8754395539c6a9/6567e8442f8754395539c701_webclip.png"
        rel="apple-touch-icon"
      />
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
            "translate3d(0px, 0px, 0px) scale3d(0, 0, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
          transformStyle: "preserve-3d",
        }}
      >
        <div className="cursor-text view" style={{ display: "block" }}>
          View
        </div>
      </div>
    </div>
        <div className="banner-circle-wrapper">
          <a
            href="https://thedesignify.com/shop"
            className="banner-circle w-inline-block"
          >
            <img
              src="./Skøld - Webflow Ecommerce Website Template_files/65743fad7d7f5fa4e9589e1d_Sale Banner.svg"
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
        <main className="main-wrapper">
          <section className="section-home-hero">
            <div className="home-hero-grid">
              <div className="line show-tablet" />
              <div
                id="w-node-_696ae45d-8008-935e-8d0d-5981deb02aa6-bb8fc4f0"
                className="home-hero-image-wrapper"
              >
                <img
                  src="./Skøld - Webflow Ecommerce Website Template_files/658bfc131e1e1d5bf34b301b_Hero.webp"
                  loading="lazy"
                  sizes="(max-width: 991px) 100vw, 50vw"
                  srcSet="https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-500.webp 500w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-800.webp 800w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-1080.webp 1080w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-1600.webp 1600w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-2000.webp 2000w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero.webp 2560w"
                  alt=""
                  className="image-cover-parallax"
                  style={{
                    willChange: "transform",
                    transform:
                      "translate3d(0px, -1.65564%, 0px) scale3d(1.1, 1.1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                  }}
                />
              </div>
              <div className="line-vertical hide-mobile-landscape" />
              <div
                id="w-node-bdc000e9-a00d-9ac0-3f24-ebc1d7affe08-bb8fc4f0"
                className="home-hero-grid-right"
              >
                <div className="home-hero-grid-right-inner">
                  <div className="margin-bottom margin-huge">
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/6583e490da15735bfeef453a_6567e8442f8754395539c6fd_icon-01.svg"
                      loading="lazy"
                      width={100}
                      alt=""
                      className="image-icon"
                      style={{
                        transform:
                          "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                        transformStyle: "preserve-3d",
                        opacity: 1,
                      }}
                    />
                  </div>
                  <div>
                    <div className="margin-bottom margin-small">
                      <div className="max-width-xlarge">
                        <h1 className="heading-large">
                          {homepageContent.heroTitle}
                        </h1>
                      </div>
                    </div>
                    <div className="max-width-large">
                      <div className="text-size-large">
                        {homepageContent.heroDescription}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="line" />
                  <div className="home-hero-grid-right-bottom">
                    <div className="text-meta">Scroll Down</div>
                    <div className="icon-1x1-xxsmall w-embed">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        width={16}
                        height={16}
                      >
                        <path fill="none" d="M0 0h24v24H0z" />
                        <path d="M13 16.172l5.364-5.364 1.414 1.414L12 20l-7.778-7.778 1.414-1.414L11 16.172V4h2v12.172z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <Logoslider/>
          <Service/>
          <section className="section-marquee">
            <div className="line" />
            <div
              className="marquee-inner"
              style={{
                willChange: "transform",
                transform: `translate3d(${10 - scrollPosition * 0.05}vw, 0, 0)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="marquee-heading outline">Selected Work</div>
              <div className="marquee-heading">Selected Work</div>
              <div className="marquee-heading outline">Selected Work</div>
              <div className="marquee-heading">Selected Work</div>
              <h2 className="marquee-heading outline">Selected Work</h2>
              <div className="marquee-heading">Selected Work</div>
              <div className="marquee-heading outline">Selected Work</div>
              <div className="marquee-heading">Selected Work</div>
              <div className="marquee-heading outline">Selected Work</div>
            </div>
          </section>
          <Work/>
          <section className="section-marquee">
            <div className="line" />
            <div
              className="marquee-inner"
              style={{
                willChange: "transform",
                transform: `translate3d(${
                  120 - scrollPosition * 0.05
                }vw, 0, 0)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="marquee-heading outline">Process</div>
              <div className="marquee-heading">Process</div>
              <div className="marquee-heading outline">Process</div>
              <div className="marquee-heading">Process</div>
              <h2 className="marquee-heading outline">Process</h2>
              <div className="marquee-heading">Process</div>
              <div className="marquee-heading outline">Process</div>
              <div className="marquee-heading">Process</div>
              <div className="marquee-heading outline">Process</div>
            </div>
            <div className="line" />
          </section>
          <Process/>
          <About/>
          {/* <section className="section-marquee">
            <div className="line" />
            <div
              className="marquee-inner"
              style={{
                willChange: "transform",
                transform:
                  "translate3d(10vw, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="marquee-heading outline">Feedback</div>
              <div className="marquee-heading">Feedback</div>
              <div className="marquee-heading outline">Feedback</div>
              <div className="marquee-heading">Feedback</div>
              <h2 className="marquee-heading outline">Feedback</h2>
              <div className="marquee-heading">Feedback</div>
              <div className="marquee-heading outline">Feedback</div>
              <div className="marquee-heading">Feedback</div>
              <div className="marquee-heading outline">Feedback</div>
            </div>
          </section> */}
          {/* <section className="section-home-testimonials">
            <div className="line" />
            <div className="home-testimonials-grid">
              <div
                id="w-node-afb7a555-b37a-d59c-f8ab-7d74fef95a4b-bb8fc4f0"
                className="home-testimonials-grid-left"
              >
                <div className="home-testimonials-grid-left-inner">
                  <div className="margin-bottom margin-xxhuge">
                    <div className="margin-bottom margin-small">
                      <div className="text-meta">TEstimonials</div>
                    </div>
                    <div className="margin-bottom margin-small">
                      <div className="max-width-medium">
                        <h2 className="heading-medium">
                          What our clients say.
                        </h2>
                      </div>
                    </div>
                    <div className="max-width-medium">
                      <div className="text-size-large">...</div>
                    </div>
                  </div>
                </div>
                <img
                  src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6e8_icon-02.svg"
                  loading="lazy"
                  width={80}
                  alt=""
                  className="image-icon"
                  style={{
                    transform:
                      "translate3d(0px, 0px, 0px) scale3d(0, 0, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                    opacity: 0,
                  }}
                />
              </div>
              <div className="line-vertical hide-tablet" />
              <div className="line show-tablet" />
              <div
                id="w-node-_59e35fac-6001-2de5-a589-6a2dd3bd10cd-bb8fc4f0"
                className="home-testimonials-grid-right"
              >
                <div id="w-node-cbee8d99-0149-7a63-a26f-b36e53b1c57e-bb8fc4f0">
                  <div className="home-testimonials-item">
                    <div className="home-testimonials-item-top">
                      <div className="subnav small">
                        <div className="text-meta">trinity</div>
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M13 16.172l5.364-5.364 1.414 1.414L12 20l-7.778-7.778 1.414-1.414L11 16.172V4h2v12.172z" />
                          </svg>
                        </div>
                      </div>
                      <div className="subnav xsmall">
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="line" />
                    <div
                      id="w-node-cbee8d99-0149-7a63-a26f-b36e53b1c58c-bb8fc4f0"
                      className="home-testimonials-item-inner"
                    >
                      <img
                        src="./Skøld - Webflow Ecommerce Website Template_files/658262505a052adfdf8bc21d_testimonial logo 3.svg"
                        loading="lazy"
                        width={45}
                        alt=""
                      />
                      <div id="w-node-cbee8d99-0149-7a63-a26f-b36e53b1c58e-bb8fc4f0">
                        <div className="margin-bottom margin-small">
                          <h3 className="heading-h4">Exceeded Expectations!</h3>
                        </div>
                        <div>
                          Working with Thedesignify on our logo design was an
                          absolute pleasure. They took the time to understand
                          our brand and vision, and the result was a logo that
                          exceeded our expectations. Creative, professional, and
                          a true pleasure to work with.
                        </div>
                      </div>
                      <div className="home-testimonials-item-author">
                        <img
                          src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c718_testimonial-04.webp"
                          loading="lazy"
                          id="w-node-cbee8d99-0149-7a63-a26f-b36e53b1c598-bb8fc4f0"
                          alt="Testimonial"
                          className="home-testimonials-item-author-image"
                        />
                        <div id="w-node-cbee8d99-0149-7a63-a26f-b36e53b1c599-bb8fc4f0">
                          <div className="text-meta">
                            Stephanie BurfordFollow
                            <br />
                          </div>
                          <div className="text-size-small text-color-muted">
                            DIR&nbsp;Trinity{" "}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="line" />
                  <div className="home-testimonials-item">
                    <div className="home-testimonials-item-top">
                      <div className="subnav small">
                        <div className="text-meta">Albayrak</div>
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M13 16.172l5.364-5.364 1.414 1.414L12 20l-7.778-7.778 1.414-1.414L11 16.172V4h2v12.172z" />
                          </svg>
                        </div>
                      </div>
                      <div className="subnav xsmall no-wrap">
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="line" />
                    <div
                      id="w-node-_77514983-7f96-688e-4b77-08b8b9f03100-bb8fc4f0"
                      className="home-testimonials-item-inner"
                    >
                      <img
                        src="./Skøld - Webflow Ecommerce Website Template_files/65825bd2e117e088d9ffee9b_testimonial logo 1.svg"
                        loading="lazy"
                        width={60}
                        alt=""
                      />
                      <div id="w-node-_77514983-7f96-688e-4b77-08b8b9f03102-bb8fc4f0">
                        <div className="margin-bottom margin-small">
                          <h3 className="heading-h4">
                            Simple and Minimalist Design
                          </h3>
                        </div>
                        <div>
                          In the world of design, simplicity is key, and
                          thedesignify mastered it. They took a complex concept
                          and distilled it into an elegant, timeless logo. The
                          entire process was smooth, and the end result speaks
                          volumes about their design expertise.
                        </div>
                      </div>
                      <div className="home-testimonials-item-author">
                        <img
                          src="./Skøld - Webflow Ecommerce Website Template_files/65827b7a5a052adfdf9b7797_Client Unknown.webp"
                          loading="lazy"
                          id="w-node-_77514983-7f96-688e-4b77-08b8b9f0310c-bb8fc4f0"
                          alt=""
                          className="home-testimonials-item-author-image"
                        />
                        <div id="w-node-_77514983-7f96-688e-4b77-08b8b9f0310d-bb8fc4f0">
                          <div className="text-meta">Hatice Albayrak</div>
                          <div className="text-size-small text-color-muted">
                            CEO Albayrak
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="line" />
                  <div className="home-testimonials-item">
                    <div className="home-testimonials-item-top">
                      <div className="subnav small">
                        <div className="text-meta">Loyalty flowers</div>
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M13 16.172l5.364-5.364 1.414 1.414L12 20l-7.778-7.778 1.414-1.414L11 16.172V4h2v12.172z" />
                          </svg>
                        </div>
                      </div>
                      <div className="subnav xsmall">
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="line" />
                    <div
                      id="w-node-_75e9ea3a-028f-0cb4-1d71-e37601b462ee-bb8fc4f0"
                      className="home-testimonials-item-inner"
                    >
                      <img
                        src="./Skøld - Webflow Ecommerce Website Template_files/658260eef0d0281fc936e299_testimonial logo 2.svg"
                        loading="lazy"
                        width={80}
                        alt=""
                      />
                      <div id="w-node-_75e9ea3a-028f-0cb4-1d71-e37601b462f0-bb8fc4f0">
                        <div className="margin-bottom margin-small">
                          <h3 className="heading-h4">
                            Responsive and Professional
                          </h3>
                        </div>
                        <div>
                          From the initial concept discussions to the final
                          revisions, Vick &amp; Neha demonstrated a high level
                          of professionalism and responsiveness. They listened
                          to our feedback and delivered a logo that perfectly
                          represents our brand identity. A pleasure to work
                          with, and we highly recommend their services.
                        </div>
                      </div>
                      <div className="home-testimonials-item-author">
                        <img
                          src="./Skøld - Webflow Ecommerce Website Template_files/65827b7a5a052adfdf9b7797_Client Unknown.webp"
                          loading="lazy"
                          id="w-node-_75e9ea3a-028f-0cb4-1d71-e37601b462fa-bb8fc4f0"
                          alt=""
                          className="home-testimonials-item-author-image"
                        />
                        <div id="w-node-_75e9ea3a-028f-0cb4-1d71-e37601b462fb-bb8fc4f0">
                          <div className="text-meta">Sarah Almutairi</div>
                          <div className="text-size-small text-color-muted">
                            CEO Loyalty Flowers
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="line-vertical hide-mobile-portrait" />
                <div className="line show-mobile-portrait" />
                <div id="w-node-_00a2815f-ca35-4677-a0de-cafe67e7c655-bb8fc4f0">
                  <div className="home-testimonials-item">
                    <div className="home-testimonials-item-top">
                      <div className="subnav small">
                        <div className="text-meta">magma MINERAL</div>
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M13 16.172l5.364-5.364 1.414 1.414L12 20l-7.778-7.778 1.414-1.414L11 16.172V4h2v12.172z" />
                          </svg>
                        </div>
                      </div>
                      <div className="subnav xsmall">
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="line" />
                    <div
                      id="w-node-_02bd917a-632b-b3d1-cf96-670fe9788cfb-bb8fc4f0"
                      className="home-testimonials-item-inner"
                    >
                      <img
                        src="./Skøld - Webflow Ecommerce Website Template_files/658262096ac8137761c1834a_testimonial logo 4.svg"
                        loading="lazy"
                        width={70}
                        alt=""
                      />
                      <div id="w-node-_02bd917a-632b-b3d1-cf96-670fe9788cfd-bb8fc4f0">
                        <div className="margin-bottom margin-small">
                          <h3 className="heading-h4">
                            Brilliant Brand Identity
                          </h3>
                        </div>
                        <div>
                          Working with The Designify was a game-changer for our
                          small business. They took the time to understand the
                          unique personality of our brand and created a brand
                          identity that not only reflected our values but also
                          resonated with our local community. The design
                          elements, from the logo to the color palette, have
                          given our cafe a fresh and inviting look. We are
                          continuously receiving numerous compliments...
                        </div>
                      </div>
                      <div className="home-testimonials-item-author">
                        <img
                          src="./Skøld - Webflow Ecommerce Website Template_files/65827b7a5a052adfdf9b7797_Client Unknown.webp"
                          loading="lazy"
                          id="w-node-_02bd917a-632b-b3d1-cf96-670fe9788d07-bb8fc4f0"
                          alt=""
                          className="home-testimonials-item-author-image"
                        />
                        <div id="w-node-_02bd917a-632b-b3d1-cf96-670fe9788d08-bb8fc4f0">
                          <div className="text-meta">Abdullah Abdali</div>
                          <div className="text-size-small text-color-muted">
                            CEO Magma
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="line" />
                  <div className="home-testimonials-item">
                    <div className="home-testimonials-item-top">
                      <div className="subnav small">
                        <div className="text-meta">eventmint</div>
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M13 16.172l5.364-5.364 1.414 1.414L12 20l-7.778-7.778 1.414-1.414L11 16.172V4h2v12.172z" />
                          </svg>
                        </div>
                      </div>
                      <div className="subnav xsmall">
                        <div className="icon-1x1-xxsmall w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                          >
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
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
                            <path d="M12 17l-5.878 3.59 1.598-6.7-5.23-4.48 6.865-.55L12 2.5l2.645 6.36 6.866.55-5.231 4.48 1.598 6.7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="line" />
                    <div
                      id="w-node-a4d232bd-ddd6-765b-7745-6de09097a405-bb8fc4f0"
                      className="home-testimonials-item-inner"
                    >
                      <img
                        src="./Skøld - Webflow Ecommerce Website Template_files/6582738d0e3b0059069a3ff5_testimonial logo 6.svg"
                        loading="lazy"
                        width={75}
                        alt=""
                      />
                      <div id="w-node-a4d232bd-ddd6-765b-7745-6de09097a407-bb8fc4f0">
                        <div className="margin-bottom margin-small">
                          <h3 className="heading-h4">
                            Top-notch Brand Identity Design
                          </h3>
                        </div>
                        <div>
                          Our experience with the Designify team was
                          exceptional. They truly captured the essence of our
                          brand and translated it into a visually stunning and
                          cohesive identity. The attention to detail,
                          creativity, and professionalism throughout the process
                          exceeded our expectations. The new brand identity has
                          not only elevated our visual presence but also
                          resonates well with our target audience. We highly
                          recommend thedesignify for their top-notch brand
                          identity design services.
                        </div>
                      </div>
                      <div className="home-testimonials-item-author">
                        <img
                          src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6fb_testimonial-02.webp"
                          loading="lazy"
                          id="w-node-a4d232bd-ddd6-765b-7745-6de09097a411-bb8fc4f0"
                          alt="Testimonial"
                          className="home-testimonials-item-author-image"
                        />
                        <div id="w-node-a4d232bd-ddd6-765b-7745-6de09097a412-bb8fc4f0">
                          <div className="text-meta">charlie mackesy</div>
                          <div className="text-size-small text-color-muted">
                            MMGR Eventmint
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section> */}
        </main>
      </div>
    </>
  );
}
