import React from 'react'
import Rahul from '../assets/team/rahul.webp'
import Astha from '../assets/team/Astha.webp'
import Jeremy from '../assets/team/jeremy.webp'
import Ankit from '../assets/team/Ankit.webp'
import { useEffect, useState } from 'react';

export default function Contact() {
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
  {/* saved from url=(0036)https://www.thedesignify.com/contact */}
  <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
  <style
    dangerouslySetInnerHTML={{
      __html:
        '\n    .wf-force-outline-none[tabindex="-1"]:focus {\n      outline: none;\n    }\n  '
    }}
  />
  <link
    href="./Contact_files/thedesignifytest.webflow.f45de37fb.css"
    rel="stylesheet"
    type="text/css"
  />
  <link href="https://fonts.googleapis.com/" rel="preconnect" />
  <link
    href="https://fonts.gstatic.com/"
    rel="preconnect"
    crossOrigin="anonymous"
  />
  <link rel="stylesheet" href="./Contact_files/css" media="all" />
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
        "\n    * {\n      -webkit-font-smoothing: antialiased;\n      -moz-osx-font-smoothing: grayscale;\n    }\n  "
    }}
  />
  <div id="page" className="page-wrapper">
    <div className="global-styles w-embed">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "\n        /* Snippet gets rid of top margin on first element in any rich text*/\n        .w-richtext>:first-child {\n          margin-top: 0;\n        }\n\n        /* Snippet gets rid of bottom margin on last element in any rich text*/\n        .w-richtext>:last-child,\n        .w-richtext ol li:last-child,\n        .w-richtext ul li:last-child {\n          margin-bottom: 0;\n        }\n\n        /*\n * Cursor\n */\n\n        .cursor-wrapper {\n          pointer-events: none;\n        }\n\n        /*\n * Reset buttons, and links styles\n */\n\n        a {\n          color: inherit;\n          text-decoration: inherit;\n          font-size: inherit;\n        }\n\n        /*\n * Blog, Shop Border Fix\n */\n\n        @media (min-width: 992px) {\n\n          .blog-post:nth-child(3n),\n          .shop-product:nth-child(3n),\n          .home-news-post:nth-child (4),\n          .post-related-post:nth-child (4) {\n            border-right: none;\n          }\n\n        }\n\n        /*\n * Marquee Stroke\n */\n\n        .marquee-heading.outline {\n          -webkit-text-stroke: 1px #242424;\n          text-stroke: 1px #242424;\n        }\n      "
        }}
      />
    </div>
    <div className="cursor-wrapper">
      <div className="cursor">
        <div className="cursor-text view">View</div>
      </div>
    </div>
    <main className="main-wrapper">
      <section className="section-contact-hero">
        <div className="contact-hero-grid">
          <div
            id="w-node-_9cb69919-907b-de77-5089-74e3ea5042b0-bb8fc504"
            className="contact-hero-grid-left"
          >
            <div className="margin-bottom margin-small">
              <div className="text-meta">Contact</div>
            </div>
            <div className="max-width-small">
              <h1 className="heading-medium">Start a new project.</h1>
            </div>
          </div>
          <div
            id="w-node-_3b533707-a3d4-a9ac-e717-069ffc62c608-bb8fc504"
            className="line-vertical hide-tablet"
          />
          <div
            id="w-node-_2a953dd6-1a84-97ee-02aa-7945f5c370b2-bb8fc504"
            className="line show-tablet"
          />
          <div
            id="w-node-_9b86eb6a-d441-64a7-0899-353f3bba90ff-bb8fc504"
            className="contact-hero-grid-right"
          >
            <div className="contact-form-wrapper w-form">
              <form
                id="contact-form"
                name="wf-form-Contact-Form"
                data-name="Contact Form"
                method="get"
                className="form"
                data-wf-page-id="65b198bba900c2b2bb8fc504"
                data-wf-element-id="e024cca0-82a5-06e1-eb7a-f1339cdfe227"
                aria-label="Contact Form"
              >
                <div className="form-field-wrapper">
                  <div className="form-label">Name</div>
                  <input
                    className="form-input w-input"
                    maxLength={256}
                    name="Name"
                    data-name="Name"
                    placeholder="Your Name"
                    type="text"
                    id="name"
                  />
                </div>
                <div className="form-field-wrapper">
                  <div className="form-label">Phone/Whatsapp </div>
                  <input
                    className="form-input w-input"
                    maxLength={256}
                    name="name-2"
                    data-name="Name 2"
                    placeholder="Number"
                    type="text"
                    id="name-2"
                  />
                </div>
                <div className="form-field-wrapper">
                  <div className="form-label">Email</div>
                  <input
                    className="form-input w-input"
                    maxLength={256}
                    name="Email"
                    data-name="Email"
                    placeholder="Your Email"
                    type="email"
                    id="email"
                  />
                </div>
                <div className="form-field-wrapper">
                  <div className="form-label">Project Summary</div>
                  <textarea
                    id="message"
                    name="Message"
                    maxLength={5000}
                    data-name="Message"
                    placeholder="Project Summary or Design Brief..."
                    className="form-input is-text-area w-input"
                    defaultValue={""}
                  />
                </div>
                <div className="form-button-wrapper">
                  <input
                    type="submit"
                    data-wait="Please wait..."
                    className="button primary large w-button"
                    defaultValue="SUBMIT"
                  />
                </div>
              </form>
              <div
                className="form-message-success w-form-done"
                tabIndex={-1}
                role="region"
                aria-label="Contact Form success"
              >
                <div>Thank you! Your submission has been received!</div>
              </div>
              <div
                className="form-message-error w-form-fail"
                tabIndex={-1}
                role="region"
                aria-label="Contact Form failure"
              >
                <div>Oops! Something went wrong while submitting the form.</div>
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
                src="./Contact_files/6576d38ff6d7ce6fc8c0c996_9.svg"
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
                    aria-current="page"
                    className="button primary large w-inline-block w--current"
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
            href="https://www.thedesignify.com/contact#page"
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
