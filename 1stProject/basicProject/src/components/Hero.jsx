import React from 'react'
import './Hero.css'
const Hero = () => {
  return (
      <main className='hero'>
      <div className='hero-content'>
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>YOUR FEET DESERVE THE BEST ANS WE ARE HERE TO HELP 
            YOU WITH OUR SHOES YOUR FEET DESERVE 
            THE BEST AND WE ARE TO HELP YOU WITH OUR SHOES
        </p>
        <div className='hero-btn'>
            <button>Shop Now</button>
            <button className='secondary'>Category</button>
        </div>

        <div className='shopping'>
            <p>Also available on</p>
            <div className='brand-icons'>
                <img src="https://static.vecteezy.com/system/resources/thumbnails/019/136/319/small/amazon-logo-amazon-icon-free-free-vector.jpg" alt="amazon" />
                <img src="https://www.itln.in/h-upload/2022/04/29/25071-flipkart1.webp" alt="flipkart" />
            </div>
        </div>
      </div>
      <div className='hero-image'>
        <img src="https://static.nike.com/a/images/f_auto,cs_srgb/w_960,c_limit/5b1a9ccf-1ec8-4e62-958f-5f301b9e851f/what-are-the-best-nike-basketball-shoes.jpg" alt="shoe-img" />
      </div>
      </main>
    
  )
}

export default Hero
