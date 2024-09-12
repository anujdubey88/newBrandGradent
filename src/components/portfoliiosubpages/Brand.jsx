import React from 'react'
import img1 from '../../assets/subPortfolio/Brand1.webp'
import img2 from '../../assets/subPortfolio/Brand2.webp'
import img3 from '../../assets/subPortfolio/Brand3.webp'
import img4 from '../../assets/subPortfolio/Brand4.webp'
import img5 from '../../assets/subPortfolio/Brand5.webp'
import img6 from '../../assets/subPortfolio/Brand6.webp'
import img7 from '../../assets/subPortfolio/Brand7.webp'
import img8 from '../../assets/subPortfolio/Brand8.webp'
import img9 from '../../assets/subPortfolio/Brand9.webp'
import img10 from '../../assets/subPortfolio/Brand10.webp'
import './subPortfolio.css'

export default function Brand() {
  return (
    <div className='brand'>
      <h3>Photography</h3>
      <h1>Brand Shooting</h1>
      <div className='grid' >
        <img src={img1}  alt="" />
        <img src={img2} alt="" />
        <img src={img3} alt="" />
        <img src={img4} alt="" />
        <img src={img5} alt="" />
        <img src={img6} alt="" />
        <img src={img7} alt="" />
        <img src={img8} alt="" />
        <img src={img9} alt="" />
        <img src={img10} alt="" />
      </div>
    </div>
  )
}
