import React from 'react'
import { Helmet } from 'react-helmet'

import Navbar from '../components/site-navigation'
import Footer from '../components/footer'
import './merch-page.css'

const products = [
  { name: 'Harmony Steps T-Shirt', image: '/Tshirts.png', price: '£25.00', link: 'https://buy.stripe.com/6oU28jgHf27k9YIe8N77O03' },
  { name: 'Harmony Steps Elite Team Jacket', image: '/TeamJackets.png', price: '£35.00', link: 'https://buy.stripe.com/00w7sD4Yx6nA2wg0hX77O0d' },
  { name: 'Harmony Steps Lycra Leggings', image: '/Leggings.png', price: '£26.50', link: 'https://buy.stripe.com/eVqbIT76F13g1scaWB77O05' },
  { name: 'Harmony Steps Leggings', image: '/Legging.png', price: '£25.00', link: 'https://buy.stripe.com/5kQfZ93UteU6eeYc0F77O08' },
  { name: 'Harmony Steps Sports Bra', image: '/SportsBra.png', price: '£22.00', link: 'https://buy.stripe.com/fZu28j62BeU6b2M6Gl77O0b' },
  { name: 'Harmony Steps Shorts', image: '/Shorts.png', price: '£23.00', link: 'https://buy.stripe.com/7sY5kv76F9zMeeYc0F77O0a' },
  { name: 'Harmony Steps Grey Oodie', image: '/Oodie.png', price: '£32.00', link: 'https://buy.stripe.com/6oU5kv3Ut7rE8UE2q577O0c' },
  { name: 'Harmony Steps Pink Oodie', image: '/PinkOodie.png', price: '£32.00', link: 'https://buy.stripe.com/6oU5kv3Ut7rE8UE2q577O0c' },
  { name: 'Steel Screw Top Water Bottle', image: '/MetalWaterBottle.png', price: '£16.50', link: 'https://buy.stripe.com/cNi8wH3Ut4fs4Eo5Ch77O01' },
  { name: 'Stanley Water Bottle', image: '/StanleyWaterBottle.png', price: '£27.50', link: 'https://buy.stripe.com/14A5kv1Ml3bo1sce8N77O07' },
  { name: 'Stanley Sports Style Water Bottle', image: '/StanleyWaterBottlecopy.png', price: '£27.50', link: 'https://buy.stripe.com/7sY9AL8aJ9zMfj2aWB77O06' },
  { name: 'Drawstring Bag', image: '/Bag.png', price: '£15.00', link: 'https://buy.stripe.com/3cIcMX3Ut27kfj27Kp77O04' },
  { name: 'Costume Bag', image: '/CostumeBag.png', price: '£26.50', link: 'https://buy.stripe.com/6oUcMXbmV3bogn6aWB77O0e' },
  { name: 'Harmony Steps Crop Top', image: '/CropTop.png', price: '£20.00', link: 'https://buy.stripe.com/8x26oz62B3boeeYggV77O09' },
  { name: 'Harmony Steps Hoodie', image: '/Hoodies.png', price: '£30.00', link: 'https://buy.stripe.com/14AbIT62B5jwb2M7Kp77O02' },
]

const MerchPage = () => (
  <div className="merch-page-container">
    <Helmet>
      <title>Merchandise | Harmony Steps</title>
      <meta name="description" content="Browse Harmony Steps dancewear, team clothing and accessories." />
      <meta property="og:title" content="Merchandise | Harmony Steps" />
      <meta property="og:description" content="Browse Harmony Steps dancewear, team clothing and accessories." />
    </Helmet>

    <Navbar rootClassName="navbar-root-class-name4" />

    <main className="merch-page-content">
      <header className="merch-page-heading studio-page-heading">
        <p className="merch-page-eyebrow studio-page-eyebrow">Studio essentials</p>
        <h1 className="studio-page-title">Harmony Steps shop</h1>
        <p className="studio-page-description">Explore dancewear, team kit and everyday essentials for the whole Harmony Steps community.</p>
      </header>

      <section className="merch-items" aria-label="Harmony Steps merchandise">
        {products.map((product) => (
          <article className="merch-item" key={product.name}>
            <div className="merch-item-image-wrap">
              <img src={product.image} alt={product.name} className="merch-item-image" loading="lazy" />
            </div>
            <div className="merch-item-info">
              <h2 className="merch-item-title">{product.name}</h2>
              <p className="merch-item-price">{product.price}</p>
              <a className="add-to-cart-button" href={product.link} target="_blank" rel="noopener noreferrer">
                Order now <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>

    <Footer rootClassName="footer-root-class-name4" />
  </div>
)

export default MerchPage
