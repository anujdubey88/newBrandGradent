import React from "react";
import {
  useServicesContent,
  useHomepageContent,
} from "../../context/ContentContext";

export default function Service() {
  const servicesContent = useServicesContent();
  const homepageContent = useHomepageContent();

  // Add fallback values to prevent undefined errors
  const safeHomepageContent = homepageContent || {};
  const safeServicesContent = servicesContent || { servicesList: {} };
  const servicesList = safeServicesContent.servicesList || {};

  // Better fallback values with actual content
  const fallbackServices = {
    branding: {
      title: 'BRANDING AND ADVERTISING',
      shortDescription: 'Premium brand-mark design. No shortcuts, no templates, no clip-art, no nonsense.'
    },
    socialMedia: {
      title: 'SOCIAL MEDIA MARKETING',
      shortDescription: 'Our most beloved passion - creating brand identities from the ground up.'
    },
    photography: {
      title: 'COMMERCIAL PHOTOGRAPHY',
      shortDescription: 'We create packaging with purpose and personality.'
    },
    appDevelopment: {
      title: 'APPLICATION DEVELOPMENT',
      shortDescription: 'Don\'t Stay Still. Its great way to stand out from competitors.'
    },
    webDevelopment: {
      title: 'WEBSITE DEVELOPMENT',
      shortDescription: 'Don\'t Stay Still. Its great way to stand out from competitors.'
    }
  };

  return (
    <section className="section-home-services">
      <div className="line" />
      <div className="home-services-grid">
        <div className="home-services-grid-left">
          <div className="margin-bottom margin-small">
            <div className="text-meta">Services</div>
          </div>
          <div className="margin-bottom margin-small">
            <div className="max-width-medium">
              <h2 className="heading-medium">
                {safeHomepageContent.servicesTitle || 'WHAT WE DO'}
              </h2>
            </div>
          </div>
          <div className="max-width-medium">
            <div className="text-size-large">
              {safeHomepageContent.servicesDescription || 'We are passionate about creating beautiful and dynamic brands, with a purpose.'}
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
                  {servicesList.branding?.title || fallbackServices.branding.title}
                </h3>
              </div>
              <div className="margin-bottom margin-medium">
                <div>
                  {servicesList.branding?.shortDescription || fallbackServices.branding.shortDescription}
                </div>
              </div>
              <a href="/services" className="button-text w-inline-block">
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
                  {servicesList.socialMedia?.title || fallbackServices.socialMedia.title}
                </h3>
              </div>
              <div className="margin-bottom margin-medium">
                <div>
                  {servicesList.socialMedia?.shortDescription || fallbackServices.socialMedia.shortDescription}
                </div>
              </div>
              <a href="/services" className="button-text w-inline-block">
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
                  {servicesList.photography?.title || fallbackServices.photography.title}
                </h3>
              </div>
              <div className="margin-bottom margin-medium">
                <div>
                  {servicesList.photography?.shortDescription || fallbackServices.photography.shortDescription}
                </div>
              </div>
              <a href="/services" className="button-text w-inline-block">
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
                  {servicesList.appDevelopment?.title || fallbackServices.appDevelopment.title}
                </h3>
              </div>
              <div className="margin-bottom margin-medium">
                <div>
                  {servicesList.appDevelopment?.shortDescription || fallbackServices.appDevelopment.shortDescription}
                </div>
              </div>
              <a href="/services" className="button-text w-inline-block">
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
                  {servicesList.webDevelopment?.title || fallbackServices.webDevelopment.title}
                </h3>
              </div>
              <div className="margin-bottom margin-medium">
                <div>
                  {servicesList.webDevelopment?.shortDescription || fallbackServices.webDevelopment.shortDescription}
                </div>
              </div>
              <a href="/services" className="button-text w-inline-block">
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
  );
}
