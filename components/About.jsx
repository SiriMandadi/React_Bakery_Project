import React from 'react'
import './About.css'
import Bakery from '../src/assets/b.jpg'

function About() {
  return (
    <>
      <div className="about">

        <h1>About <span>SweetBliss</span></h1>
        <p className="subtitle">Baking Happiness, One Bite at a Time</p>

        <div className="about-content">

          <div className="about-img">
            <img src={Bakery} alt="Fresh bakery products" />
          </div>

          <div className="about-text">
            <h2>Welcome to SweetBliss Bakery!</h2>

            <p>
              We believe that every moment becomes sweeter
              with freshly baked happiness. Our bakery is
              dedicated to creating delicious cakes, pastries,
              cookies and breads using quality ingredients
              and lots of love.
            </p>

            <p>
              From crispy croissants to soft and delicious
              cakes, every product is prepared with care
              to bring a smile to your face.
            </p>

            <h3>Freshly Baked. Made with Love!</h3>

          </div>

        </div>

        

        <div className="features">

          <div className="feature-card">
            <h2>♡</h2>
            <h3>Made with Love</h3>
            <p>Every treat is prepared with care and passion.</p>
          </div>

          <div className="feature-card">
            <h2>✿</h2>
            <h3>Quality Ingredients</h3>
            <p>We focus on quality ingredients and great taste.</p>
          </div>

          <div className="feature-card">
            <h2>♨</h2>
            <h3>Freshly Baked</h3>
            <p>Fresh and delicious treats for every occasion.</p>
          </div>

          <div className="feature-card">
            <h2>♡</h2>
            <h3>Customer Happiness</h3>
            <p>Your happiness is our biggest reward.</p>
          </div>

        </div>

      </div>
    </>
  )
}

export default About