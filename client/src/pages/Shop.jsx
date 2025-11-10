import React from 'react'
import Hero from '../components/Hero'
import Popular from '../components/Popular'
import Offers from '../components/Offers'
import NewArrival from '../components/NewArrival'
import NewsLetter from '../components/NewsLetter'
const Shop = () => {
  return (
    <div className='flex flex-col xl:gap-10 gap-20 overflow-x-hidden'>
      <Hero/>
      <Popular/>
      <Offers/>
     <NewArrival/>
      <NewsLetter/>
    </div>
  )
}

export default Shop
