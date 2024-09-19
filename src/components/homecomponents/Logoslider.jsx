
import React, { useEffect, useState } from 'react';
import logo1 from '../../assets/logo/badminton.webp';
import logo2 from '../../assets/logo/bindi.webp';
import logo3 from '../../assets/logo/eduaarya.webp';
import logo4 from '../../assets/logo/msa.webp';
import logo5 from '../../assets/logo/tilak.webp';
import logo6 from '../../assets/logo/zambara.webp';
import logo7 from '../../assets/logo/a.webp';

const LogoSlider = () => {
  const [slider, setSlider] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlider((prevSlider) => (prevSlider - 1) % 2600); 
    }, 10); 
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-home-clients">
      <div className="line" />
      <div className="home-clients-grid">
        <div className="padding-horizontal padding-xlarge">
          <div className="padding-vertical padding-large">
            <h2 className="text-meta">Brands We’ve worked with</h2>
          </div>
        </div>
        <div className="line show-tablet" />
        <div className="line-vertical hide-mobile-landscape" />
        <div className="home-clients-logos">
          <div
            className="home-clients-logos-grid"
            style={{
              transform: `translate3d(${slider}px, 0px, 0px)`,
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {/* Repeat the logos for scrolling effect */}
            {[...Array(3)].map((_, index) => (
              <div key={index} className="home-clients-logos-inner">
                {[logo1, logo2, logo3, logo4, logo5, logo6, logo7].map(
                  (logo, idx) => (
                    <img
                      key={idx}
                      src={logo}
                      loading="eager"
                      alt=""
                      height={60}
                      className="home-clients-logo-image"
                    />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoSlider;

