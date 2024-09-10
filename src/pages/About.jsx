import React from 'react'
import Rahul from '../assets/team/rahul.webp'
import Astha from '../assets/team/Astha.webp'
import Jeremy from '../assets/team/jeremy.webp'
import Ankit from '../assets/team/Ankit.webp'
import { useEffect, useState } from 'react';


export default function About() {
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = () => {
    const position = window.scrollY;
    setScrollPosition(position);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <>
  {/* saved from url=(0034)https://www.thedesignify.com/about */}
  <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
  <style
    dangerouslySetInnerHTML={{
      __html: '.wf-force-outline-none[tabindex="-1"]:focus{outline:none;}'
    }}
  />
  <title>About Me</title>
  <meta content="About Me" property="og:title" />
  <meta content="About Me" property="twitter:title" />
  <meta content="width=device-width, initial-scale=1" name="viewport" />
  <meta content="Webflow" name="generator" />
  <link
    href="./About Me_files/thedesignifytest.webflow.f45de37fb.css"
    rel="stylesheet"
    type="text/css"
  />
  <link href="https://fonts.googleapis.com/" rel="preconnect" />
  <link
    href="https://fonts.gstatic.com/"
    rel="preconnect"
    crossOrigin="anonymous"
  />
  <link rel="stylesheet" href="./About Me_files/css" media="all" />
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
        "\n  * {\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n"
    }}
  />
  <div id="page" className="page-wrapper">
    <div className="global-styles w-embed">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "\n\n/* Snippet gets rid of top margin on first element in any rich text*/\n.w-richtext>:first-child {\n\tmargin-top: 0;\n}\n\n/* Snippet gets rid of bottom margin on last element in any rich text*/\n.w-richtext>:last-child, .w-richtext ol li:last-child, .w-richtext ul li:last-child {\n\tmargin-bottom: 0;\n}\n\n/*\n * Cursor\n */\n\n.cursor-wrapper {\n\tpointer-events: none;\n}\n\n/*\n * Reset buttons, and links styles\n */\n \na {\n\tcolor: inherit;\n\ttext-decoration: inherit;\n\tfont-size: inherit;\n}\n\n/*\n * Blog, Shop Border Fix\n */\n\n@media (min-width: 992px) {\n\t\n  .blog-post:nth-child(3n),\n  .shop-product:nth-child(3n),\n  .home-news-post:nth-child (4),\n  .post-related-post:nth-child (4) {\n    border-right: none;\n  }\n\n}\n\n/*\n * Marquee Stroke\n */\n\n.marquee-heading.outline {\n\t-webkit-text-stroke: 1px #242424;\n\ttext-stroke: 1px #242424;\n}\n\n\n"
        }}
      />
    </div>
    <div className="cursor-wrapper">
      <div className="cursor">
        <div className="cursor-text view">View</div>
      </div>
    </div>
    <main className="main-wrapper">
      <section className="section-about-hero">
        <div className="about-hero-grid">
          <div className="line show-tablet" />
          <div
            id="w-node-_6b80fbe7-83f6-141d-039c-283761ae00db-bb8fc4fa"
            className="about-hero-image-wrapper"
          >
            <img
              src="./About Me_files/658bfc138653bfa16ded0f55_About.webp"
              loading="lazy"
              sizes="(max-width: 991px) 100vw, 50vw"
              srcSet="https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc138653bfa16ded0f55_About-p-500.webp 500w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc138653bfa16ded0f55_About-p-800.webp 800w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc138653bfa16ded0f55_About-p-1080.webp 1080w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc138653bfa16ded0f55_About-p-1600.webp 1600w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc138653bfa16ded0f55_About-p-2000.webp 2000w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc138653bfa16ded0f55_About.webp 2560w"
              alt=""
              className="image-cover-parallax"
              style={{
                willChange: "transform",
                transform:
                  "translate3d(0px, -1.14464%, 0px) scale3d(1.1, 1.1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                transformStyle: "preserve-3d"
              }}
            />
          </div>
          <div className="line-vertical hide-mobile-landscape" />
          <div
            id="w-node-_6b80fbe7-83f6-141d-039c-283761ae00de-bb8fc4fa"
            className="about-hero-grid-right"
          >
            <div className="about-hero-grid-right-inner">
              <div className="margin-bottom margin-huge">
                <img
                  src="./About Me_files/6567e8442f8754395539c6e8_icon-02.svg"
                  loading="lazy"
                  width={80}
                  alt=""
                  className="image-icon"
                  style={{
                    transform:
                      "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                    transformStyle: "preserve-3d",
                    opacity: 1
                  }}
                />
              </div>
              <div>
                <div className="margin-bottom margin-small">
                  <div className="max-width-xlarge">
                    <h1 className="heading-large">We’re on your level.</h1>
                  </div>
                </div>
                <div className="max-width-large">
                  <div className="text-size-large">
                  Our creative team specializes in transforming visions into reality, with a focus on driving traffic, engagement, and conversions for both industry-leading brands and startups.
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="line" />
              <div className="about-hero-grid-right-bottom">
                <div className="text-meta">We believe in</div>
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
      <section className="section-about-experience">
        <div className="line" />
        <div className="about-experience-grid">
          <div className="about-experience-grid-left">
            <div className="margin-bottom margin-huge">
              <h1 className="heading-large">We believe in</h1>
            </div>
            <img
              src="./About Me_files/6567e8442f8754395539c6fd_icon-01.svg"
              loading="lazy"
              width={80}
              alt=""
              className="image-icon"
              style={{
                transform:
                  "translate3d(0px, 0px, 0px) scale3d(0, 0, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                transformStyle: "preserve-3d",
                opacity: 0
              }}
            />
          </div>
          <div className="line-vertical hide-mobile-landscape" />
          <div className="line show-mobile-landscape" />
          <div
            id="w-node-d02a4670-5591-dd7a-1451-2722eb8f896e-bb8fc4fa"
            className="about-experience-grid-right"
          >
            <div
              id="w-node-d02a4670-5591-dd7a-1451-2722eb8f8970-bb8fc4fa"
              className="about-experience-item"
            >
              <div id="w-node-d02a4670-5591-dd7a-1451-2722eb8f8971-bb8fc4fa">
                <div className="margin-bottom margin-xsmall">
                  <h3 className="heading-h4 text-uppercase">
                    <strong>Simplicity</strong>
                  </h3>
                </div>
                <div>
                  Good design doesn't need to be complicated. Simple is
                  beautiful. Minimal and effective designs are our mantra.
                </div>
              </div>
            </div>
            <div className="line" />
            <div
              id="w-node-c4341a49-09ec-40d7-3ebc-bd9545df30b6-bb8fc4fa"
              className="about-experience-item"
            >
              <div id="w-node-c4341a49-09ec-40d7-3ebc-bd9545df30b7-bb8fc4fa">
                <div className="margin-bottom margin-xsmall">
                  <h3 className="heading-h4 text-uppercase">
                    <strong>Distinctiveness</strong>
                  </h3>
                </div>
                <div>
                  Identifying what makes you unique and special is the first
                  step to build a memorable brand.
                </div>
              </div>
            </div>
            <div className="line" />
            <div
              id="w-node-d02a4670-5591-dd7a-1451-2722eb8f8986-bb8fc4fa"
              className="about-experience-item"
            >
              <div id="w-node-d02a4670-5591-dd7a-1451-2722eb8f8987-bb8fc4fa">
                <div className="margin-bottom margin-xsmall">
                  <h3 className="heading-h4 text-uppercase">
                    <strong>Collaboration</strong>
                  </h3>
                </div>
                <div>
                  We love involving our clients in the creative process,
                  listening to their ideas and getting their feedback.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-social">
        <section className="section-marquee-secondary">
          <div className="line" />
          <div
            className="marquee-secondary-inner"
            style={{
              willChange: "transform",
              transform:
                `translate3d(${10 - scrollPosition * 0.05}vw, 0, 0)`,
              transformStyle: "preserve-3d"
            }}
          >
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
            <div className="marquee-secondary-text">+++ MEET THE TEAM</div>
          </div>
          <div className="line" />
        </section>
        <div
          id="w-node-_2d8b7842-062d-0901-be9c-a23322715a76-f3e98926"
          className="social-grid"
        >
          <div className="social-grid-left">
            <a
              id="w-node-_4043d67a-c9ca-c0a5-1411-39e39ca41924-f3e98926"
              href="https://www.instagram.com/creativeartist/"
              target="_blank"
              className="social-item w-inline-block"
            >
              <div className="padding-large">
                <div className="social-item-inner">
                  <img
                    src={Rahul}
                    loading="lazy"
                    width={200}
                    height={200}
                    alt=""
                    className="home-testimonials-item-author-image artist-profile-image"
                  />
                  <div>
                    <div className="margin-bottom margin-xsmall">
                      <h3 className="heading-h4 text-uppercase">
                      Rahul Vats
                      </h3>
                      <div className="text-size-small text-color-muted">
                      Co-Founder | Entrepreneur
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line" />
              <div className="social-item-bottom">
                <div className="text-meta">VISIT&nbsp;INSTAGRAM</div>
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
            </a>
            <div className="line-vertical hide-mobile-portrait" />
            <div
              id="w-node-b5c5e663-d7d1-5c81-7d1e-58748d90b98e-f3e98926"
              className="line show-mobile-portrait"
            />
            <a
              id="w-node-f9ac6c4e-111f-3216-8928-7e8537139a4b-f3e98926"
              href="https://www.instagram.com/thelogoartist/"
              target="_blank"
              className="social-item w-inline-block"
            >
              <div className="padding-large">
                <div className="social-item-inner">
                  <img
                    src={Astha}
                    loading="lazy"
                    width={200}
                    height={200}
                    alt=""
                    className="home-testimonials-item-author-image artist-profile-image"
                  />
                  <div>
                    <div className="margin-bottom margin-xsmall">
                      <h3 className="heading-h4 text-uppercase">Astha Agrawal</h3>
                      <div className="text-size-small text-color-muted">
                      Co-Founder | Software Developer
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line" />
              <div className="social-item-bottom">
                <div className="text-meta">Visit Instagram</div>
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
            </a>
          </div>
          <div
            id="w-node-_9c58e20d-5643-436f-5eb1-54ebbb168853-f3e98926"
            className="line-vertical"
          />
          <div
            id="w-node-d5e82cb8-26cb-4561-a206-9f4e0f1fadd7-f3e98926"
            className="line show-tablet"
          />
          <div className="social-grid-right">
            <a
              id="w-node-b20ae980-67ff-e5a2-c212-e01e472fe143-f3e98926"
              href="https://www.instagram.com/shixshit/"
              target="_blank"
              className="social-item w-inline-block"
            >
              <div className="padding-large">
                <div className="social-item-inner">
                  <img
                    src={Jeremy}
                    loading="lazy"
                    width={200}
                    height={200}
                    alt=""
                    id="w-node-_200a7948-5df9-7260-7cef-3b0b4387cac8-f3e98926"
                    className="home-testimonials-item-author-image artist-profile-image"
                  />
                  <div>
                    <div className="margin-bottom margin-xsmall">
                      <h3 className="heading-h4 text-uppercase">Mritunjoy Jeremy</h3>
                      <div className="text-size-small text-color-muted">
                      Co-Founder | Software Developer
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line" />
              <div className="social-item-bottom">
                <div className="text-meta">VISIT&nbsp;INSTAGRAM</div>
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
            </a>
            <div className="line-vertical hide-mobile-portrait" />
            <div
              id="w-node-a77b222f-0e75-0415-da47-d0e72d916e54-f3e98926"
              className="line show-mobile-portrait"
            />
            <a
              id="w-node-b20ae980-67ff-e5a2-c212-e01e472fe153-f3e98926"
              href="https://dribbble.com/thebrandmarks"
              target="_blank"
              className="social-item w-inline-block"
            >
              <div className="padding-large">
                <div className="social-item-inner">
                  <img
                    src={Ankit}
                    loading="lazy"
                    width={200}
                    height={200}
                    alt=""
                    className="home-testimonials-item-author-image artist-profile-image"
                  />
                  <div>
                    <div className="margin-bottom margin-xsmall">
                      <h3 className="heading-h4 text-uppercase">Ankit Raj</h3>
                      <div className="text-size-small text-color-muted">
                      Co-Founder | Visual Artist
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="line" />
              <div className="social-item-bottom">
                <div className="text-meta">Visit Dribbble</div>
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
            </a>
          </div>
        </div>
      </section>
    </main>
    <div className="footer">
      <div className="line" />
      <div className="footer-grid">
        <div
          id="w-node-_010eb94e-e537-e275-f514-c9f83fd6c0e6-3fd6c0e0"
          className="footer-grid-left"
        >
          <div className="margin-bottom margin-small">
            <a href="https://www.thedesignify.com/" className="w-inline-block">
              <img
                src="./About Me_files/6576d38ff6d7ce6fc8c0c996_9.svg"
                loading="lazy"
                width={100}
                height="Auto"
                alt=""
              />
            </a>
          </div>
          <div className="text-meta">
            <a href="https://www.realestate.com.au/sold/property-apartment-sa-tonsley-139798203">
            Prajna Puram, KCG Campus, opp. PRL, Navrangpura, Ahmedabad, Gujarat – 380015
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
                          transformStyle: "preserve-3d"
                        }}
                      >
                        Start Project
                      </div>
                      <div
                        className="button-inner-text-hover"
                        style={{
                          transform:
                            "translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d"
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
            © 2024 BrandGradient. All rights reserved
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
            href="https://www.thedesignify.com/about#page"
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

  )
}
