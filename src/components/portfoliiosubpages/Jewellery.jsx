import React from 'react'
import img1 from '../../assets/subPortfolio/Jewellery1.webp'
import img2 from '../../assets/subPortfolio/Jewellery2.webp'
import img3 from '../../assets/subPortfolio/Jewellery3.webp'
import img4 from '../../assets/subPortfolio/Jewellery4.webp'
import img5 from '../../assets/subPortfolio/Jewellery5.webp'
import img6 from '../../assets/subPortfolio/Jewellery6.webp'
import img7 from '../../assets/subPortfolio/Jewellery7.webp'
import img8 from '../../assets/subPortfolio/Jewellery8.webp'
import img9 from '../../assets/subPortfolio/Jewellery9.webp'
import img10 from '../../assets/subPortfolio/Jewellery10.webp'

export default function Jewellery() {
  return (
    <div className='brand'>
        <h3>Photography</h3>
      <h1>Jewellery Shoot</h1>
      <div className='grid'>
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
      </div>
    </div>
  )
}
