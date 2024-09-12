import React from 'react'
import image1 from '../../assets/subPortfolio/oldeStories1.webp'
import image2 from '../../assets/subPortfolio/oldeStories2.webp'

export default function OldeStories() {
  return (
    <div className='brand'>
        <h3>Branding</h3>
        <h1>Olde Stories</h1>
        <div className='banner'>
          <img src={image1} alt="" />
          <img src={image1} alt="" />
        </div>
    </div>
  )
}
