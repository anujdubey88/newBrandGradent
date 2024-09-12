import React from 'react'
import { Link } from "react-router-dom";

export default function Footer() {
  const date = new Date()
  const year = date.getFullYear();
  return (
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
                <Link to="/">
                Prajna Puram, KCG Campus, opp. PRL, Navrangpura, Ahmedabad, Gujarat – 380015
                </Link>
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
                © {year} BrandGradient. All rights reserved
              </div>
            </div>
            <div className="line show-tablet" />
            <div className="footer-bottom-nav">
              <div className="line-vertical hide-tablet" />
              <a
                href="https://www.instagram.com/brandgradientofficial"
                target="_blank"
                className="footer-bottom-nav-item w-inline-block"
              >
                <div className="text-meta">Instagram</div>
              </a>
              <div className="line-vertical hide-mobile-portrait" />
              <div className="line show-mobile-portrait" />
              <a
                href="https://www.linkedin.com/company/brandgradient/"
                target="_blank"
                className="footer-bottom-nav-item w-inline-block"
              >
                <div className="text-meta">LinkedIn</div>
              </a>
              <div className="line-vertical hide-mobile-portrait" />
              <div className="line show-mobile-portrait" />
              <a
                href="https://www.behance.net/TheDesignifyTeam"
                target="_blank"
                className="footer-bottom-nav-item w-inline-block"
              >
                <div className="text-meta">Facebook</div>
              </a>
              <div className="line-vertical hide-mobile-portrait" />
              <div className="line show-mobile-portrait" />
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
  )
}
