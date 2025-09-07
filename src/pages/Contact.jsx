import React from 'react'
import Team from '../components/common/Team.jsx'

export default function Contact() {
  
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
      <section className="section-contact-info">
        <div className="line" />
        <div className="container-large">
          <div className="padding-vertical padding-xxlarge">
            <div className="contact-info-grid">
              <div className="contact-info-item">
                <div className="margin-bottom margin-small">
                  <div className="text-meta">Address</div>
                </div>
                <div className="text-size-large">
                  PRAJNA PURAM, KCG CAMPUS, OPP. PRL, NAVRANGPURA, AHMEDABAD, GUJARAT – 380015
                </div>
              </div>
              <div className="contact-info-item">
                <div className="margin-bottom margin-small">
                  <div className="text-meta">Get in touch</div>
                </div>
                <div className="text-size-large">
                  <a href="/contact" className="button primary large w-inline-block" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '1rem' }}>
                    <div className="button-inner">
                      <div className="button-inner-text">START PROJECT</div>
                    </div>
                  </a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="margin-bottom margin-small">
                  <div className="text-meta">Follow us</div>
                </div>
                <div className="social-links">
                  <a href="https://www.instagram.com/brandgradientofficial" target="_blank" rel="noopener noreferrer" className="text-size-large" style={{ marginRight: '2rem' }}>
                    INSTAGRAM
                  </a>
                  <a href="https://www.linkedin.com/company/brandgradient/" target="_blank" rel="noopener noreferrer" className="text-size-large" style={{ marginRight: '2rem' }}>
                    LINKEDIN
                  </a>
                  <a href="https://www.behance.net/TheDesignifyTeam" target="_blank" rel="noopener noreferrer" className="text-size-large">
                    FACEBOOK
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="line" />
      </section>
      <Team/>
    </main>
  </div>
</>

  )
}
