import React from 'react'
import img1 from '../../assets/subPortfolio/Banners.gif'
import img2 from '../../assets/subPortfolio/Banners2.gif'
import img3 from '../../assets/subPortfolio/Banners3.gif'
import img4 from '../../assets/subPortfolio/Banners4.gif'
import img5 from '../../assets/subPortfolio/Banners5.gif'
import img6 from '../../assets/subPortfolio/Banners6.gif'
import img7 from '../../assets/subPortfolio/Banners7.gif'
import img8 from '../../assets/subPortfolio/Banners8.gif'
import img9 from '../../assets/subPortfolio/Banners9.gif'
import img10 from '../../assets/subPortfolio/Banners10.gif'
import img11 from '../../assets/subPortfolio/Banners11.gif'
import './subPortfolio.css'
export default function Banners() {
  return (
    <div className='Banners'>
      <h1>Banners</h1>
      <div className='banner'>
        <img src={img1} alt="" />
        <img src={img2} alt="" />
        <img src={img3} alt="" />
        <img src={img4} alt="" />
        <img src={img5} alt="" />
        <img src={img6} alt="" />
        <img src={img7} alt="" />
        <img src={img8} alt="" />
        <img src={img9} alt="" />
        <img src={img10} alt="" />
        <img src={img11} alt="" />
      </div>
    </div>
  )
}
