import React from 'react'
import { useHomepageContent } from '../../context/ContentContext'

export default function About() {
  const homepageContent = useHomepageContent();
  
  // Add fallback values to prevent undefined errors
  const safeContent = homepageContent || {};

  return (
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
                        {safeContent.aboutTitle || 'Our procedure is characterized by an agile method combining strategy, design and technology and excellent people too.'}
                      </h2>
                    </div>
                    <div className="text-rich-text w-richtext">
                      <p>
                        <h4>{safeContent.aboutSubtitle || '21+ years of experience‍'}</h4>
                        {safeContent.aboutDescription || 'At Brand Gradient, we are passionate about creating beautiful and dynamic brands with purpose. We believe branding doesn\'t end at a logo – we offer comprehensive brand identity services that build customer loyalty and drive business growth. With a blend of corporate, freelance, and product-building experience, our team brings a diverse skill set and a comprehensive understanding of various industries. We specialize in branding & advertising, social media marketing, commercial photography, web development, and application development – delivering exceptional results without shortcuts or templates.'}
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
  )
}
