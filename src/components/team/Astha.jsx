import React from 'react'
import astha from '../../assets/profile/Astha.webp'

export default function Astha() {
  return (
    <section className="section-home-hero">
        <div className="home-hero-grid">
            <div className="line show-tablet" />
            <div
            id="w-node-_696ae45d-8008-935e-8d0d-5981deb02aa6-bb8fc4f0"
            className="home-hero-image-wrapper"
            >
            <img
                src={astha}
                loading="lazy"
                sizes="(max-width: 991px) 100vw, 50vw"
            //   srcSet="https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-500.webp 500w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-800.webp 800w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-1080.webp 1080w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-1600.webp 1600w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero-p-2000.webp 2000w, https://assets-global.website-files.com/6567e8442f8754395539c6a9/658bfc131e1e1d5bf34b301b_Hero.webp 2560w"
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
                <div>
                <div className="margin-bottom margin-huge">
                    <div className="margin-bottom margin-small max-width-xlarge">
                    <h1 className="heading-large">
                        Astha Agrawal
                    </h1>
                    </div>
                    <div className="max-width-xlarge">
                    <h4 >
                        Communication Designer | Co-Founder
                    </h4>
                    </div>
                </div>
                <div className="max-width-large">
                    <div className="text-size-large">
                    <ul>
                        <li><span>Sculpting Designs for Effective Solutions</span></li>
                        <li><span>Backed by 4 years of experience at Myntra and Meesho</span></li>
                        <li><span>Being a NIFT alumni you can trust with high quality content</span></li>
                        <li><span>"Beauty lies in details and satisfaction" is her unwavering belief.</span></li>
                    </ul>
                    </div>
                </div>
                </div>
            </div>
            <div>
                <div className="line" />
                {/* <div className="home-hero-grid-right-bottom">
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
                </div> */}
            </div>
            </div>
        </div>
        </section>
  )
}
