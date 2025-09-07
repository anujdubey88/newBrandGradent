import React from 'react'
import process from "../../assets/logo/BG.svg";
import { useProcessContent } from '../../context/ContentContext';

export default function Process() {
  const processContent = useProcessContent();
  
  // Add fallback values to prevent undefined errors
  const safeContent = processContent || {};
  const steps = safeContent.steps || {};
  return (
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
                    src={process}
                    loading="lazy"
                    data-w-id="ef5b6f1c-317d-1f06-390d-4e0bbd55ef02"
                    sizes="(max-width: 991px) 100vw, 50vw"
                    alt=""
                    // srcSet="https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc13dc011682414086e7_Process%20Main%20Page-p-500.webp 500w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc13dc011682414086e7_Process%20Main%20Page-p-800.webp 800w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc13dc011682414086e7_Process%20Main%20Page-p-1080.webp 1080w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc13dc011682414086e7_Process%20Main%20Page.webp 1600w"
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
                        src={process}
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
                            {safeContent.title || 'Process we Follow'}
                            <br />
                          </h2>
                        </div>
                      </div>
                      <div className="max-width-medium">
                        <div className="text-size-large">
                          {safeContent.subtitle || 'Your new design in just four steps.'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="home-process-item">
                    <div className="line" />
                    <div className="home-process-item-top">
                      <div className="text-meta">{steps.step1?.subtitle || 'Market Research'}</div>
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
                        {steps.step1?.number || '01'}
                      </div>
                      <div id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef1b-bb8fc4f0">
                        <div className="margin-bottom margin-xsmall">
                          <h3 className="heading-h4 text-uppercase">
                            {steps.step1?.title || 'Start with the Market Research'}
                          </h3>
                        </div>
                        <div className="text-rich-text w-richtext">
                          <ul>
                            {steps.step1?.features?.map((feature, index) => (
                              <li key={index}><span>{feature}</span></li>
                            )) || [
                              <li key="1"><span>Execution</span></li>,
                              <li key="2"><span>Feedback & Iteration</span></li>,
                              <li key="3"><span>Final Product</span></li>
                            ]}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="home-process-item _02">
                    <div className="line" />
                    <div className="home-process-item-top">
                      <div className="text-meta">{steps.step2?.subtitle || 'User Research'}</div>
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
                        {steps.step2?.number || '02'}
                      </div>
                      <div id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef33-bb8fc4f0">
                        <div className="margin-bottom margin-xsmall">
                          <h3 className="heading-h4 text-uppercase">
                            {steps.step2?.title || 'User Research'}
                          </h3>
                        </div>
                        <div className="text-rich-text w-richtext">
                          <ul>
                            {steps.step2?.features?.map((feature, index) => (
                              <li key={index}><span>{feature}</span></li>
                            )) || [
                              <li key="1"><span>Customer Demographics</span></li>,
                              <li key="2"><span>Consumer Behavior</span></li>,
                              <li key="3"><span>Competitor Analysis</span></li>,
                              <li key="4"><span>Market Trends and Opportunities</span></li>
                            ]}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="home-process-item _03">
                    <div className="line" />
                    <div className="home-process-item-top">
                      <div className="text-meta">{steps.step3?.subtitle || 'Prototyping'}</div>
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
                        {steps.step3?.number || '03'}
                      </div>
                      <div id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef4b-bb8fc4f0">
                        <div className="margin-bottom margin-xsmall">
                          <h3 className="heading-h4 text-uppercase">
                            {steps.step3?.title || 'Prototyping'}
                          </h3>
                        </div>
                        <div className="text-rich-text w-richtext">
                          <ul>
                            {steps.step3?.features?.map((feature, index) => (
                              <li key={index}><span>{feature}</span></li>
                            )) || [
                              <li key="1"><span>Research of target audience</span></li>,
                              <li key="2"><span>Testing Brand Perception</span></li>,
                              <li key="3"><span>Building Strategy</span></li>
                            ]}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="home-process-item _04">
                    <div className="line" />
                    <div className="home-process-item-top">
                      <div className="text-meta">{steps.step4?.subtitle || 'Ready to Design'}</div>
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
                        {steps.step4?.number || '04'}
                      </div>
                      <div id="w-node-ef5b6f1c-317d-1f06-390d-4e0bbd55ef63-bb8fc4f0">
                        <div className="margin-bottom margin-xsmall">
                          <h3 className="heading-h4 text-uppercase">
                            {steps.step4?.title || 'Ready to Design'}
                          </h3>
                        </div>
                        <div className="text-rich-text w-richtext">
                          <ul>
                            {steps.step4?.features?.map((feature, index) => (
                              <li key={index}><span>{feature}</span></li>
                            )) || [
                              <li key="1"><span>Concept Validation</span></li>,
                              <li key="2"><span>Iterative Design</span></li>,
                              <li key="3"><span>User Experience</span></li>
                            ]}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="home-process-button">
                  <a
                    href={safeContent.ctaLink || "/contact"}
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
                        {safeContent.ctaText || 'Get in touch'}
                      </div>
                      <div
                        className="button-inner-text-hover"
                        style={{
                          transform:
                            "translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)",
                          transformStyle: "preserve-3d",
                        }}
                      >
                        {safeContent.ctaText || 'Get in touch'}
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </section>
  )
}
