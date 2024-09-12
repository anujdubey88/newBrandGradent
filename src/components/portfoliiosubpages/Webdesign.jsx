import React from 'react'
import img1 from '../../assets/subPortfolio/web1.webp'
import img2 from '../../assets/subPortfolio/web2.webp'
import img3 from '../../assets/subPortfolio/web3.webp'
import img4 from '../../assets/subPortfolio/web4.webp'
import img5 from '../../assets/subPortfolio/web5.webp'

export default function Webdesign() {
  return (
    <div className='brand'>
      <h1>In-App Store pages and E-mailers for Myntra</h1>
      <div className='banner'>
        <img src={img1} alt="" />
        <img src={img2} alt="" />
        <img src={img3} alt="" />
        <img src={img4} alt="" />
        <img src={img5} alt="" />
      </div>
    </div>
  )
}
