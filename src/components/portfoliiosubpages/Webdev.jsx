import React from 'react'
import img1 from '../../assets/subPortfolio/webdev.webp'
import Button from '@mui/material/Button';
import './subPortfolio.css'
export default function Webdev() {
  return (
    <div className='webdev'>
        <img src={img1} alt="" />
      <div>
        <h1>WordPress based website</h1>
        <h2>New Meal Heist Founded For Extraordinary Taste</h2>
        <h3>The food court area is designed to be visually appealing and appealing to the senses, with large windows that let in plenty of natural light and allow customers to people-watch while they enjoy their meals. The walls are decorated with eye-catching murals and artwork, adding to the overall ambiance of the space.</h3>
        <a href="https://mealheist.in/"><Button variant="contained" sx={{mt:5}}>VISIT</Button></a>
      </div>
    </div>
  )
}
