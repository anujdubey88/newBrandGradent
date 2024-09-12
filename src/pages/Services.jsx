import React, {useState} from "react";
import Footer from "../components/Footer";

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <>
      {/* saved from url=(0037)https://www.thedesignify.com/services */}
      <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
      <style
        dangerouslySetInnerHTML={{
          __html: '.wf-force-outline-none[tabindex="-1"]:focus{outline:none;}',
        }}
      />
      <title>Services</title>
      <meta content="Services" property="og:title" />
      <meta content="Services" property="twitter:title" />
      <meta content="width=device-width, initial-scale=1" name="viewport" />
      <meta content="Webflow" name="generator" />
      <link
        href="./Services_files/thedesignifytest.webflow.f45de37fb.css"
        rel="stylesheet"
        type="text/css"
      />
      <link href="https://fonts.googleapis.com/" rel="preconnect" />
      <link
        href="https://fonts.gstatic.com/"
        rel="preconnect"
        crossOrigin="anonymous"
      />
      <link rel="stylesheet" href="./Services_files/css" media="all" />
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
              willChange: "transform",
              transform:
                "translate3d(0.007vw, 49.991vh, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="cursor-text view">View</div>
          </div>
        </div>
        <main className="main-wrapper">
          <section className="section-services-hero">
            <div className="about-services-grid">
              <div className="line show-tablet" />
              <div
                id="w-node-_7837b4d4-23e2-6619-3003-2e2e48387155-bb8fc54a"
                className="services-hero-image-wrapper"
              >
                <img
                  src="./Services_files/658bfc14337a1ca4c2d06389_Services.webp"
                  loading="lazy"
                  sizes="(max-width: 991px) 100vw, 50vw"
                  srcSet="https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc14337a1ca4c2d06389_Services-p-500.webp 500w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc14337a1ca4c2d06389_Services-p-800.webp 800w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc14337a1ca4c2d06389_Services-p-1080.webp 1080w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc14337a1ca4c2d06389_Services-p-1600.webp 1600w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc14337a1ca4c2d06389_Services-p-2000.webp 2000w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc14337a1ca4c2d06389_Services.webp 2560w"
                  alt=""
                  className="image-cover-parallax"
                  style={{
                    willChange: "transform",
                    transform:
                      "translate3d(0px, -0.99302%, 0px) scale3d(1.1, 1.1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                  }}
                />
              </div>
              <div className="line-vertical hide-mobile-landscape" />
              <div
                id="w-node-_7837b4d4-23e2-6619-3003-2e2e48387158-bb8fc54a"
                className="services-hero-grid-right"
              >
                <div className="services-hero-grid-right-inner">
                  <div className="margin-bottom margin-huge">
                    <img
                      src="./Services_files/6567e8442f8754395539c6f9_icon-03.svg"
                      loading="lazy"
                      width={80}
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
                        <h1 className="heading-large">What we do.</h1>
                      </div>
                    </div>
                    <div className="max-width-large">
                      <div className="text-size-large">
                        We are passionate about creating beautiful and dynamic
                        brands, with a purpose. We know branding doesn’t end at
                        a logo and we offer brand identity services to fit all
                        your brand needs and beyond.
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="line" />
                  <div className="about-hero-grid-right-bottom">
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
          <section className="section-services-services">
            <div className="line" />
            <div className="services-services-item">
              <div
                id="w-node-_7837b4d4-23e2-6619-3003-2e2e48387179-bb8fc54a"
                className="services-services-item-title-wrapper"
                onClick={() => handleToggle(1)}
              >
                <div className="services-services-item-title">01</div>
                <h2 className="services-services-item-title">Branding and Advertising</h2>
                <div className="services-services-item-title-icon">
                  <div
                    id="w-node-ae784fae-b0ca-4143-875a-96b774421db5-bb8fc54a"
                    className="icon-1x1-medium w-embed"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      width={28}
                      height={28}
                    >
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div
                className={`services-services-item-content-wrapper ${
                  activeIndex === 1 ? "active" : ""
                }`}
                style={{ width: "100%", height: "100%" }}
              >
                <div className="line" />
                <div className="services-services-item-content">
                  <div
                    id="w-node-eb05820a-76d6-1de8-3341-744f6f2b049a-bb8fc54a"
                    className="image-wrapper"
                  >
                    <img
                      src="./Services_files/65b1fb92ce7c0ef081e23d12_Logo Image.jpg"
                      loading="lazy"
                      id="w-node-_46676135-047f-1f73-7803-3ca7ba44872d-bb8fc54a"
                      sizes="(max-width: 991px) 100vw, 25vw"
                      alt=""
                      srcSet="https://assets-global.website-files.com/6567e8442f8754395539c6a9/65b1fb92ce7c0ef081e23d12_Logo%20Image-p-500.jpg 500w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/65b1fb92ce7c0ef081e23d12_Logo%20Image-p-800.jpg 800w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/65b1fb92ce7c0ef081e23d12_Logo%20Image-p-1080.jpg 1080w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/65b1fb92ce7c0ef081e23d12_Logo%20Image.jpg 1200w"
                      className="image-cover"
                    />
                  </div>
                  <div className="line-vertical hide-tablet" />
                  <div className="line show-tablet" />
                  <div className="services-services-item-content-inner">
                    <div className="margin-bottom margin-huge">
                      <div className="text-meta">
                      LET’S BUILD BRAND & REACH THE AUDIENCE
                      </div>
                    </div>
                    <div className="text-rich-text w-richtext">
                      <p>
                      Branding and advertising are vital for establishing a distinct brand identity and effectively promoting it to a wide audience. Through branding, we will help your business create a unique persona and build customer loyalty. We will provide effective advertising to help your business communicate its brand message, generate awareness, and drive customer engagement and conversions. Thus contributing to your brand visibility, credibility, and business growth.
                      The Importance of Branding & Advertising:
                      </p>
                      <ul role="list">
                        <li>Business Growth and Success</li>
                        <li>Brand Differentiation</li>
                        <li>Increased Market Visibility</li>
                        <li>Customer Recognition and Trust</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line" />
            </div>
            <div className="services-services-item">
              <div
                id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd14480e-bb8fc54a"
                className="services-services-item-title-wrapper"
                onClick={() => handleToggle(2)}
              >
                <div className="services-services-item-title">02</div>
                <h2 className="services-services-item-title">
                Social Media Marketing
                </h2>
                <div className="services-services-item-title-icon">
                  <div
                    id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144814-bb8fc54a"
                    className="icon-1x1-medium w-embed"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      width={28}
                      height={28}
                    >
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div
                className={`services-services-item-content-wrapper ${
                  activeIndex === 2 ? "active" : ""
                }`}
                style={{ width: "100%", height: "100%" }}
              >
                <div className="line" />
                <div className="services-services-item-content">
                  <div
                    id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144818-bb8fc54a"
                    className="image-wrapper"
                  >
                    <img
                      src="./Services_files/65c2a91f6924c7304c53256a_Gif.gif"
                      loading="lazy"
                      id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144819-bb8fc54a"
                      alt=""
                      className="image-cover"
                    />
                  </div>
                  <div className="line-vertical hide-tablet" />
                  <div className="line show-tablet" />
                  <div className="services-services-item-content-inner">
                    <div className="margin-bottom margin-huge">
                      <div className="text-meta">
                      MARK YOUR DIGITAL PRESENCE WITH GRADIENTS
                      </div>
                    </div>
                    <div className="text-rich-text w-richtext">
                      <p>
                      Social media marketing maximises brand reach and customer engagement through compelling content creation, targeted advertising, and interactive communication. We will help promote your brand, engages audiences, and drives business growth in the digital landscape. The Importance of Social Media Marketing:
                        <br />
                      </p>
                      <ul role="list">
                        <li>Increased Brand Awareness</li>
                        <li>Targeted Audience Engagement</li>
                        <li>Cost-Effective Marketing</li>
                        <li>Improved Customer Loyalty</li>
                        
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line" />
            </div>
            <div className="services-services-item">
              <div
                id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd14480e-bb8fc54a"
                className="services-services-item-title-wrapper"
                onClick={() => handleToggle(3)}
              >
                <div className="services-services-item-title">03</div>
                <h2 className="services-services-item-title">
                Commercial Photography
                </h2>
                <div className="services-services-item-title-icon">
                  <div
                    id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144814-bb8fc54a"
                    className="icon-1x1-medium w-embed"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      width={28}
                      height={28}
                    >
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div
                className={`services-services-item-content-wrapper ${
                  activeIndex === 3 ? "active" : ""
                }`}
                style={{ width: "100%", height: "100%" }}
              >
                <div className="line" />
                <div className="services-services-item-content">
                  <div
                    id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144818-bb8fc54a"
                    className="image-wrapper"
                  >
                    <img
                      src="./Services_files/65c2a91f6924c7304c53256a_Gif.gif"
                      loading="lazy"
                      id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144819-bb8fc54a"
                      alt=""
                      className="image-cover"
                    />
                  </div>
                  <div className="line-vertical hide-tablet" />
                  <div className="line show-tablet" />
                  <div className="services-services-item-content-inner">
                    <div className="margin-bottom margin-huge">
                      <div className="text-meta">
                      LET US CAPTURE THE ESSENCE OF YOUR BRAND AND BRING YOUR VISION TO LIFE.
                      </div>
                    </div>
                    <div className="text-rich-text w-richtext">
                      <p>
                      Experience the transformative impact of commercial photography on your brand’s success. We understand the significance and deliver commercial photography in capturing attention, conveying messages, and driving consumer interest. We have a team of experienced photographers who plays a crucial role in visual storytelling and image creation, helping businesses achieve remarkable success. The Importance of Commercial Photography:
                        <br />
                      </p>
                      <ul role="list">
                        <li>Product Promotion and Sales</li>
                        <li>Professionalism and Credibility</li>
                        <li>Visual Appeal and Impact</li>
                        <li>Brand Identity and Differentiation</li>
                        
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line" />
            </div>
            <div className="services-services-item">
              <div
                id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd14480e-bb8fc54a"
                className="services-services-item-title-wrapper"
                onClick={() => handleToggle(4)}
              >
                <div className="services-services-item-title">04</div>
                <h2 className="services-services-item-title">
                Web Development
                </h2>
                <div className="services-services-item-title-icon">
                  <div
                    id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144814-bb8fc54a"
                    className="icon-1x1-medium w-embed"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      width={28}
                      height={28}
                    >
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div
                className={`services-services-item-content-wrapper ${
                  activeIndex === 4 ? "active" : ""
                }`}
                style={{ width: "100%", height: "100%" }}
              >
                <div className="line" />
                <div className="services-services-item-content">
                  <div
                    id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144818-bb8fc54a"
                    className="image-wrapper"
                  >
                    <img
                      src="./Services_files/65c2a91f6924c7304c53256a_Gif.gif"
                      loading="lazy"
                      id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144819-bb8fc54a"
                      alt=""
                      className="image-cover"
                    />
                  </div>
                  <div className="line-vertical hide-tablet" />
                  <div className="line show-tablet" />
                  <div className="services-services-item-content-inner">
                    <div className="margin-bottom margin-huge">
                      <div className="text-meta">
                      MARK YOUR DIGITAL PRESENCE WITH GRADIENTS
                      </div>
                    </div>
                    <div className="text-rich-text w-richtext">
                      <p>
                      Website design and development involves creating and building websites that are visually appealing, user-friendly, and functional. We will help encompasses the entire process of designing, coding and launching a website that meets the specific needs and goals of a business or individual. The goal of website design and development is to create a compelling online presence that engages users, communicates the brand message, and facilitates a positive user experience. The Importance of Web Development:
                        <br />
                      </p>
                      <ul role="list">
                        <li>Business Growth and Conversions</li>
                        <li>User Experience and Engagement</li>
                        <li>First Impression and Brand Image</li>
                        <li>Online Visibility and Reach</li>
                        
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line" />
            </div>
            <div className="services-services-item">
              <div
                id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd14480e-bb8fc54a"
                className="services-services-item-title-wrapper"
                onClick={() => handleToggle(5)}
              >
                <div className="services-services-item-title">05</div>
                <h2 className="services-services-item-title">
                Application Development
                </h2>
                <div className="services-services-item-title-icon">
                  <div
                    id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144814-bb8fc54a"
                    className="icon-1x1-medium w-embed"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      width={28}
                      height={28}
                    >
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div
                className={`services-services-item-content-wrapper ${
                  activeIndex === 5 ? "active" : ""
                }`}
                style={{ width: "100%", height: "100%" }}
              >
                <div className="line" />
                <div className="services-services-item-content">
                  <div
                    id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144818-bb8fc54a"
                    className="image-wrapper"
                  >
                    <img
                      src="./Services_files/65c2a91f6924c7304c53256a_Gif.gif"
                      loading="lazy"
                      id="w-node-_1cb517bb-3601-29b6-1aa6-7729dd144819-bb8fc54a"
                      alt=""
                      className="image-cover"
                    />
                  </div>
                  <div className="line-vertical hide-tablet" />
                  <div className="line show-tablet" />
                  <div className="services-services-item-content-inner">
                    <div className="margin-bottom margin-huge">
                      <div className="text-meta">
                      MARK YOUR DIGITAL PRESENCE WITH GRADIENTS
                      </div>
                    </div>
                    <div className="text-rich-text w-richtext">
                      <p>
                      Application development is the art of creating custom solutions through design, coding, and testing. With a focus on user experience and problem-solving, our Application development team deliver solutions that drive business success and optimize processes to become time efficient. Experience the power of our custom Application solutions. The Importance of Web Development:
                        <br />
                      </p>
                      <ul role="list">
                        <li>Business Growth and Conversions</li>
                        <li>User Experience and Engagement</li>
                        <li>First Impression and Brand Image</li>
                        <li>Online Visibility and Reach</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line" />
            </div>
          </section>
          <div className="banner-circle-wrapper">
            <a
              href="https://thedesignify.com/shop"
              className="banner-circle w-inline-block"
            >
              <img
                src="./Services_files/65743fad7d7f5fa4e9589e1d_Sale Banner.svg"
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
        <Footer/>
      </div>
    </>
  );
}
