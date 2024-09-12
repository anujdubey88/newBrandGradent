import React, { useEffect, useState }  from 'react'
import Rahul from '../assets/team/rahul.webp'
import Astha from '../assets/team/Astha.webp'
import Jeremy from '../assets/team/jeremy.webp'
import Ankit from '../assets/team/Ankit.webp'

export default function Team() {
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
  )
}
