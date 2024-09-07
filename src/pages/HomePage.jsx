import React from "react";
import "../App.css";

export default function HomePage() {
  return (
    <>
      {/* saved from url=(0029)http://localhost:3000/ */}
      <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
      <style
        dangerouslySetInnerHTML={{
          __html: '.wf-force-outline-none[tabindex="-1"]:focus{outline:none;}',
        }}
      />
      <title>Skøld - Webflow Ecommerce Website Template</title>
      <meta
        content="Skøld - Webflow Ecommerce Website Template"
        property="og:title"
      />
      <meta
        content="https://cdn.prod.website-files.com/637a6648e6c2121498a65a3a/637dce0d602973a1393a3f49_skold-search-result-preview.webp"
        property="og:image"
      />
      <meta
        content="Skøld - Webflow Ecommerce Website Template"
        property="twitter:title"
      />
      <meta
        content="https://cdn.prod.website-files.com/637a6648e6c2121498a65a3a/637dce0d602973a1393a3f49_skold-search-result-preview.webp"
        property="twitter:image"
      />
      <meta content="width=device-width, initial-scale=1" name="viewport" />
      <meta content="Webflow" name="generator" />
      <link
        href="./Skøld - Webflow Ecommerce Website Template_files/thedesignifytest.webflow.f45de37fb.css"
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
            <div className="cursor-text view" style={{ display: "none" }}>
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
                          Give Your BRAND The Due Attention.
                        </h1>
                      </div>
                    </div>
                    <div className="max-width-large">
                      <div className="text-size-large">
                        We specialise in crafting unique logos, brand
                        identities, packaging &amp; motion design...
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="line" />
                  <div className="home-hero-grid-right-bottom">
                    <div className="text-meta">SCroll Down</div>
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
          <section className="section-home-clients">
            <div className="line" />
            <div className="home-clients-grid">
              <div className="padding-horizontal padding-xlarge">
                <div className="padding-vertical padding-large">
                  <h2 className="text-meta">Brands I’ve worked with</h2>
                </div>
              </div>
              <div className="line show-tablet" />
              <div className="line-vertical hide-mobile-landscape" />
              <div className="home-clients-logos">
                <div
                  data-w-id="7e3dd3b7-19fd-db9f-a2a1-6db6692c740c"
                  className="home-clients-logos-grid"
                  style={{
                    transform:
                      "translate3d(-743.145px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                  }}
                >
                  <div className="home-clients-logos-inner">
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/6583896e6987d5bb9ffb7582_freelancer logo.svg"
                      loading="eager"
                      alt=""
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/65838961043fa8662835c553_upwork logo.svg"
                      loading="eager"
                      alt=""
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/658262096ac8137761c1834a_testimonial logo 4.svg"
                      loading="eager"
                      alt=""
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/658262224467f564df59b561_testimonial logo 5.svg"
                      loading="eager"
                      alt=""
                      height={30}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/65825bd2e117e088d9ffee9b_testimonial logo 1.svg"
                      loading="eager"
                      alt=""
                      height={50}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/658260eef0d0281fc936e299_testimonial logo 2.svg"
                      loading="eager"
                      alt=""
                      height={60}
                      className="home-clients-logo-image"
                    />
                  </div>
                  <div className="home-clients-logos-inner">
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/6583896e6987d5bb9ffb7582_freelancer logo.svg"
                      loading="eager"
                      alt=""
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/65838961043fa8662835c553_upwork logo.svg"
                      loading="eager"
                      alt=""
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/658262096ac8137761c1834a_testimonial logo 4.svg"
                      loading="eager"
                      alt=""
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/658262224467f564df59b561_testimonial logo 5.svg"
                      loading="eager"
                      alt=""
                      height={30}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/65825bd2e117e088d9ffee9b_testimonial logo 1.svg"
                      loading="eager"
                      alt=""
                      height={50}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/658260eef0d0281fc936e299_testimonial logo 2.svg"
                      loading="eager"
                      alt=""
                      height={60}
                      className="home-clients-logo-image"
                    />
                  </div>
                  <div className="home-clients-logos-inner">
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6c3_client-01.svg"
                      loading="eager"
                      alt="Client Logo"
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6c5_client-02.svg"
                      loading="eager"
                      alt="Client Logo"
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6b4_client-03.svg"
                      loading="eager"
                      alt="Client Logo"
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6c7_client-04.svg"
                      loading="eager"
                      alt="Client Logo"
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6b3_client-06.svg"
                      loading="eager"
                      alt="Client Logo"
                      height={60}
                      className="home-clients-logo-image"
                    />
                    <img
                      src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6c4_client-05.svg"
                      loading="eager"
                      alt="Client Logo"
                      height={30}
                      className="home-clients-logo-image last"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="section-home-services">
            <div className="line" />
            <div className="home-services-grid">
              <div className="home-services-grid-left">
                <div className="margin-bottom margin-small">
                  <div className="text-meta">Services</div>
                </div>
                <div className="margin-bottom margin-small">
                  <div className="max-width-medium">
                    <h2 className="heading-medium">WHAT WE DO</h2>
                  </div>
                </div>
                <div className="max-width-medium">
                  <div className="text-size-large">
                    We are passionate about creating beautiful and dynamic
                    brands, with a purpose. We know branding doesn’t end at a
                    logo and we offer brand identity services to fit all your
                    brand needs and beyond.
                  </div>
                </div>
              </div>
              <div className="line-vertical hide-mobile-landscape" />
              <div className="line show-mobile-landscape" />
              <div
                id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f91f-bb8fc4f0"
                className="home-services-grid-right"
              >
                <div
                  id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f921-bb8fc4f0"
                  className="home-services-item"
                >
                  <img
                    src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6fd_icon-01.svg"
                    loading="lazy"
                    width={60}
                    alt=""
                  />
                  <div id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f923-bb8fc4f0">
                    <div className="margin-bottom margin-xsmall">
                      <h3 className="heading-h3 text-uppercase">
                        Branding and Advertising
                      </h3>
                    </div>
                    <div className="margin-bottom margin-medium">
                      <div>
                        Premium brand-mark design. No shortcuts, no templates,
                        no clip-art, no nonsense.
                      </div>
                    </div>
                    <a
                      href="http://localhost:3000/services"
                      className="button-text w-inline-block"
                    >
                      <div className="button-text-text">More Information</div>
                      <div
                        className="button-text-line"
                        style={{
                          transform:
                            "translate3d(0%, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d",
                        }}
                      />
                    </a>
                  </div>
                </div>
                <div className="line" />
                <div
                  id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f92d-bb8fc4f0"
                  className="home-services-item"
                >
                  <img
                    src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6e8_icon-02.svg"
                    loading="lazy"
                    width={60}
                    alt=""
                  />
                  <div id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f92f-bb8fc4f0">
                    <div className="margin-bottom margin-xsmall">
                      <h3 className="heading-h3 text-uppercase">
                        Social Media Marketing
                      </h3>
                    </div>
                    <div className="margin-bottom margin-medium">
                      <div>
                        Our most beloved passion - creating brand identities
                        from the ground up.
                      </div>
                    </div>
                    <a
                      href="http://localhost:3000/services"
                      className="button-text w-inline-block"
                    >
                      <div className="button-text-text">More Information</div>
                      <div
                        className="button-text-line"
                        style={{
                          transform:
                            "translate3d(0%, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d",
                        }}
                      />
                    </a>
                  </div>
                </div>
                <div className="line" />
                <div
                  id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f939-bb8fc4f0"
                  className="home-services-item"
                >
                  <img
                    src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6f9_icon-03.svg"
                    loading="lazy"
                    width={60}
                    alt=""
                  />
                  <div id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f93b-bb8fc4f0">
                    <div className="margin-bottom margin-xsmall">
                      <h3 className="heading-h3 text-uppercase">
                        Commercial Photography
                      </h3>
                    </div>
                    <div className="margin-bottom margin-medium">
                      <div>
                        We create packaging with purpose and personality.
                      </div>
                    </div>
                    <a
                      href="http://localhost:3000/services"
                      className="button-text w-inline-block"
                    >
                      <div className="button-text-text">More Information</div>
                      <div
                        className="button-text-line"
                        style={{
                          transform:
                            "translate3d(0%, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d",
                        }}
                      />
                    </a>
                  </div>
                </div>
                <div className="line" />
                <div
                  id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f945-bb8fc4f0"
                  className="home-services-item"
                >
                  <img
                    src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6e3_icon-04.svg"
                    loading="lazy"
                    width={60}
                    alt=""
                  />
                  <div id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f947-bb8fc4f0">
                    <div className="margin-bottom margin-xsmall">
                      <h3 className="heading-h3 text-uppercase">
                        Application Development
                      </h3>
                    </div>
                    <div className="margin-bottom margin-medium">
                      <div>
                        Don’t Stay Still. Its great way to stand out from
                        competitors.
                      </div>
                    </div>
                    <a
                      href="http://localhost:3000/services"
                      className="button-text w-inline-block"
                    >
                      <div className="button-text-text">More Information</div>
                      <div
                        className="button-text-line"
                        style={{
                          transform:
                            "translate3d(0%, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d",
                        }}
                      />
                    </a>
                  </div>
                </div>
                <div className="line" />
                <div
                  id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f945-bb8fc4f0"
                  className="home-services-item"
                >
                  <img
                    src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6e3_icon-04.svg"
                    loading="lazy"
                    width={60}
                    alt=""
                  />
                  <div id="w-node-_68eaa7ac-b0c1-d0f6-77d3-1b9f3ac4f947-bb8fc4f0">
                    <div className="margin-bottom margin-xsmall">
                      <h3 className="heading-h3 text-uppercase">
                        Website Development
                      </h3>
                    </div>
                    <div className="margin-bottom margin-medium">
                      <div>
                        Don’t Stay Still. Its great way to stand out from
                        competitors.
                      </div>
                    </div>
                    <a
                      href="http://localhost:3000/services"
                      className="button-text w-inline-block"
                    >
                      <div className="button-text-text">More Information</div>
                      <div
                        className="button-text-line"
                        style={{
                          transform:
                            "translate3d(0%, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d",
                        }}
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="section-marquee">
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
                        href="http://localhost:3000/project/horizon"
                        className="home-work-image-left-top w-inline-block"
                      >
                        <img
                          loading="lazy"
                          alt="Horizon"
                          src="./Skøld - Webflow Ecommerce Website Template_files/65b0474d4f9ee6d4ffdf9b03_A copy.jpg"
                          sizes="(max-width: 767px) 100vw, 50vw"
                          srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy-p-1600.jpg 1600w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b0474d4f9ee6d4ffdf9b03_A%20copy.jpg 1799w"
                          className="image-cover-link"
                          style={{
                            transform:
                              "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                            transformStyle: "preserve-3d",
                          }}
                        />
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
                            href="http://localhost:3000/project/estee-design"
                            className="home-work-image-left-bottom w-inline-block"
                          >
                            <img
                              loading="lazy"
                              alt="Estee Design"
                              src="./Skøld - Webflow Ecommerce Website Template_files/65b063704237db77d13cd92f_Untitled-2_01.jpg"
                              sizes="(max-width: 479px) 100vw, (max-width: 767px) 50vw, 25vw"
                              srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65b063704237db77d13cd92f_Untitled-2_01.jpg 1600w"
                              className="image-cover-link"
                              style={{
                                transform:
                                  "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                                transformStyle: "preserve-3d",
                              }}
                            />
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
                            href="http://localhost:3000/project/catherinedemeur"
                            className="home-work-image-left-bottom w-inline-block"
                          >
                            <img
                              loading="lazy"
                              alt="Catherine De Meur"
                              src="./Skøld - Webflow Ecommerce Website Template_files/65af9fb0d290774261e400f3_AA.jpg"
                              sizes="(max-width: 479px) 100vw, (max-width: 767px) 50vw, 25vw"
                              srcSet="https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA-p-500.jpg 500w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA-p-800.jpg 800w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6567e8442f8754395539c6ba/65af9fb0d290774261e400f3_AA.jpg 1400w"
                              className="image-cover-link"
                              style={{
                                transform:
                                  "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                                transformStyle: "preserve-3d",
                              }}
                            />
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
                                  Catherine De Meur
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
                      href="http://localhost:3000/project/monarch"
                      className="home-work-image-right w-inline-block"
                    >
                      <img
                        loading="lazy"
                        alt="Monarch"
                        src="./Skøld - Webflow Ecommerce Website Template_files/65af6a3abc1384117ad7e302_A.jpg"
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
                </div>
              </div>
            </div>
          </section>
          <section className="section-marquee">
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
          <section className="section-home-process">
            <div className="home-process-grid">
              <div
                id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef00-bb8fc4f0"
                className="home-process-grid-left"
              >
                <div
                  id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef01-bb8fc4f0"
                  className="home-process-image-wrapper"
                >
                  <img
                    src="./Skøld - Webflow Ecommerce Website Template_files/658bfc13dc011682414086e7_Process Main Page.webp"
                    loading="lazy"
                    data-w-id="ef5b6f1c-317d-1f06-390d-4e0bbd55ef02"
                    sizes="(max-width: 991px) 100vw, 50vw"
                    alt=""
                    srcSet="https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc13dc011682414086e7_Process%20Main%20Page-p-500.webp 500w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc13dc011682414086e7_Process%20Main%20Page-p-800.webp 800w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc13dc011682414086e7_Process%20Main%20Page-p-1080.webp 1080w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc13dc011682414086e7_Process%20Main%20Page.webp 1600w"
                    className="image-cover"
                  />
                </div>
              </div>
              <div className="line show-tablet" />
              <div className="line-vertical hide-mobile-landscape" />
              <div id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef04-bb8fc4f0">
                <div className="home-process-grid-right">
                  <div className="home-process-grid-right-inner">
                    <div className="margin-bottom margin-xxhuge">
                      <img
                        src="./Skøld - Webflow Ecommerce Website Template_files/6567e8442f8754395539c6e3_icon-04.svg"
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
                    <div>
                      <div className="margin-bottom margin-small">
                        <div className="max-width-medium">
                          <h2 className="heading-medium">
                            Process we Follow
                            <br />
                          </h2>
                        </div>
                      </div>
                      <div className="max-width-medium">
                        <div className="text-size-large">
                          Your new design in just four steps.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="home-process-item">
                    <div className="line" />
                    <div className="home-process-item-top">
                      <div className="text-meta">Market Research</div>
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
                    <div className="line" />
                    <div
                      id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef18-bb8fc4f0"
                      className="home-process-item-inner"
                    >
                      <div
                        id="w-node-ea06c0a2-bd56-5acd-fcb3-df0b5bdb3b43-bb8fc4f0"
                        className="heading-h3"
                      >
                        01
                      </div>
                      <div id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef1b-bb8fc4f0">
                        <div className="margin-bottom margin-xsmall">
                          <h3 className="heading-h4 text-uppercase">
                            Start with the Market Research
                          </h3>
                        </div>
                        <div className="text-rich-text w-richtext">
                          <p>
                            To give us the best possible chance of nailing your
                            brief and creating the perfect design for your
                            business, we need to gather as much information from
                            you as possible.
                          </p>
                          <p>
                            Send us the brief or give us a call for an in-depth
                            chat about your business and what you want your
                            design to achieve. The information you give us at
                            this first stage will help us to delve deeper and
                            gain a detailed understanding of what makes your
                            business tick. From company history and future goals
                            to your competition and target audiences, we’ll
                            discuss it all.
                            <br />
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="home-process-item _02">
                    <div className="line" />
                    <div className="home-process-item-top">
                      <div className="text-meta">
                        User Research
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
                          <path d="M13 16.172l5.364-5.364 1.414 1.414L12 20l-7.778-7.778 1.414-1.414L11 16.172V4h2v12.172z" />
                        </svg>
                      </div>
                    </div>
                    <div className="line" />
                    <div
                      id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef30-bb8fc4f0"
                      className="home-process-item-inner"
                    >
                      <div
                        id="w-node-_37584c4c-c366-0f6f-9783-dfd346b9c14e-bb8fc4f0"
                        className="heading-h3"
                      >
                        02
                      </div>
                      <div id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef33-bb8fc4f0">
                        <div className="margin-bottom margin-xsmall">
                          <h3 className="heading-h4 text-uppercase">
                            User Research
                          </h3>
                        </div>
                        <div className="text-rich-text w-richtext">
                          <p>
                            At this stage, we will study your brief in detail,
                            researching your company, competitors, and target
                            market. It allows us to make sure that all design
                            decisions are made with thought and purpose,
                            highlighting everything unique about your company.{" "}
                          </p>
                          <p>
                            Our exploration here helps us discover ideas that we
                            can draw on when it comes to drafting the initial
                            design concepts. We begin by creating a mood board
                            of images, color palettes, and symbols that resonate
                            with your brand and represent your industry. Next,
                            we put pen to paper and create rough sketches of
                            design concepts. Once we have a few promising ideas
                            to explore, we refine only the strongest concepts,
                            providing a smaller selection of high-quality
                            designs for you to consider.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="home-process-item _03">
                    <div className="line" />
                    <div className="home-process-item-top">
                      <div className="text-meta">Prototyping</div>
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
                    <div className="line" />
                    <div
                      id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef48-bb8fc4f0"
                      className="home-process-item-inner"
                    >
                      <div
                        id="w-node-b224e44a-4b40-e4da-7d25-1ed291dc5fed-bb8fc4f0"
                        className="heading-h3"
                      >
                        03
                      </div>
                      <div id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef4b-bb8fc4f0">
                        <div className="margin-bottom margin-xsmall">
                          <h3 className="heading-h4 text-uppercase">
                            Prototyping
                          </h3>
                        </div>
                        <div className="text-rich-text w-richtext">
                          <p>
                            Once we’ve finalized your initial designs, we’ll put
                            together a detailed PDF document to present our
                            initial ideas. In this document, we will demonstrate
                            how and why we arrived at our final concepts, and
                            why we think they would work for your business.
                          </p>
                          <p>
                            We’ll show each design in full color, demonstrating
                            its versatility and how it could be used in
                            different applications. We also take the time to
                            mock up real-world examples for each design concept,
                            helping you to envision how it will look in use. If
                            you feel the final design could be tweaked to better
                            suit your requirements, we’ll be happy to provide
                            revisions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="home-process-item _04">
                    <div className="line" />
                    <div className="home-process-item-top">
                      <div className="text-meta">Ready to Design</div>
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
                    <div className="line" />
                    <div
                      id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef60-bb8fc4f0"
                      className="home-process-item-inner"
                    >
                      <div
                        id="w-node-d38a14fb-9dc7-91c8-c21e-d31a5108ba21-bb8fc4f0"
                        className="heading-h3"
                      >
                        04
                      </div>
                      <div id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef63-bb8fc4f0">
                        <div className="margin-bottom margin-xsmall">
                          <h3 className="heading-h4 text-uppercase">
                            Ready to Design
                          </h3>
                        </div>
                        <div className="text-rich-text w-richtext">
                          <p>
                            Once you’re completely happy and have chosen your
                            final design, we’ll send it to you in all
                            industry-standard file formats ready for print and
                            digital use.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="home-process-button">
                  <a
                    href="http://localhost:3000/contact"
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
                        Get in touch
                      </div>
                      <div
                        className="button-inner-text-hover"
                        style={{
                          transform:
                            "translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d",
                        }}
                      >
                        Get in touch
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </section>
          <section className="section-home-about">
            <div className="line" />
            <div className="home-about-grid">
              <div
                id="w-node-a6b2bf7f-b651-709b-62a1-f5016f085b27-bb8fc4f0"
                className="home-about-grid-left"
              >
                <div>
                  <div className="margin-bottom margin-small">
                    {/* <div className="text-meta">ABOUT</div> */}
                  </div>
                  <div className="margin-bottom margin-medium">
                    <div className="max-width-medium">
                      <h2 className="">
                        Our procedure is characterized by an agile method combining strategy, design and technology and excellent people too.
                      </h2>
                    </div>
                    <div className="text-rich-text w-richtext">
                      <p>‍</p>
                      <p>
                        Our mission is to help passionate business owners create
                        opportunities to explode their businesses by developing
                        a professional and effective visual language in their
                        brands. Our approach is creating simple yet beautiful
                        logo and brand identities, to deliver a finished product
                        that goes beyond expectations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line-vertical hide-tablet" />
              <div className="line show-tablet" />
              <div
                id="w-node-a6b2bf7f-b651-709b-62a1-f5016f085b36-bb8fc4f0"
                className="home-about-image-wrapper"
              >
                <img
                  src="./Skøld - Webflow Ecommerce Website Template_files/658bfc1331b46a04159cd332_About Main Page.webp"
                  loading="lazy"
                  sizes="(max-width: 991px) 100vw, 50vw"
                  srcSet="https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc1331b46a04159cd332_About%20Main%20Page-p-500.webp 500w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc1331b46a04159cd332_About%20Main%20Page-p-800.webp 800w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc1331b46a04159cd332_About%20Main%20Page-p-1080.webp 1080w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc1331b46a04159cd332_About%20Main%20Page.webp 1600w"
                  alt=""
                  className="image-cover-parallax"
                  style={{
                    willChange: "transform",
                    transform:
                      "translate3d(0px, -7%, 0px) scale3d(1.1, 1.1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                  }}
                />
              </div>
            </div>
          </section>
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
        <div className="footer">
          <div className="line" />
          <div className="footer-grid">
            <div
              id="w-node-_010eb94e-e537-e275-f514-c9f83fd6c0e6-3fd6c0e0"
              className="footer-grid-left"
            >
              <div className="margin-bottom margin-small">
                <a
                  href="http://localhost:3000/"
                  aria-current="page"
                  className="w-inline-block w--current"
                >
                  <img
                    src="./Skøld - Webflow Ecommerce Website Template_files/6576d38ff6d7ce6fc8c0c996_9.svg"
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
                        href="http://localhost:3000/contact"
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
                href="http://localhost:3000/#page"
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
