import React from 'react'
import ankit from '../../assets/profile/Ankit.webp'

export default function Ankit() {
  return (
    <section className="section-home-hero">
    <div className="home-hero-grid">
        <div className="line show-tablet" />
        <div
        id="w-node-_696ae45d-8008-935e-8d0d-5981deb02aa6-bb8fc4f0"
        className="home-hero-image-wrapper"
        >
        <img
            src={ankit}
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
                    
 Ankit Raj
                </h1>
                </div>
                <div className="max-width-xlarge">
                <h4 >
                Visual Artist | Co-Founder
                </h4>
                </div>
            </div>
            <div className="max-width-large">
                <div className="text-size-large">
                <ul>
                    <li><span>Extraordinary choices led him to pursue art & photography</span></li>
                    <li><span>Passion turned into a profession, capturing & creating moments</span></li>
                    <li><span>Collaborated with professional artists and prestigious brands</span></li>
                    <li><span>A keen observer, revealing captivating stories through his lens</span></li>
                </ul>
                </div>
            </div>
            </div>
        </div>
        <div>
            <div className="line" />
        </div>
        </div>
    </div>
    </section>
  )
}
