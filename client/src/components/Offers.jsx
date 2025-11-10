import React from 'react'
import exclusive_image from '../assets/exclusive_image.png'
const Offers = () => {
  return (
    <div className='md:w-[70%] w-[90%] overflow-hidden pt-10   bg-gradient-to-b from-0% from-[#fde1ff] to-60% to-[#e1ffea22] flex justify-center items-center mx-auto md:flex-row gap-10 xl:mt-15 xl:gap-40'>
      <div className='flex flex-col xl:gap-5 gap-7 justify-center items-center'>
        <div className='text-start'>
        <h1 className='text-[#171717] xl:text-[70px] text-[40px] font-semibold '>Exclusive</h1>
        <h1 className='text-[#171717] xl:text-[70px] text-[30px] font-semibold '>Offers For You</h1>
        </div>
        <p className='text-[#171717] text-[22px] font-bold text-start px-8'>ONLY ON BEST SELLERS PRODUCT</p>
        <div className='lg:w-[282px] w-[200px] h-[60px] rounded-4xl bg-[#ff4141] text-[22px]  text-white font-medium cursor-pointer  place-content-center text-center active:bg-[#e25757]'>Check Now</div>
      </div>
      <div>
        <img src={exclusive_image} alt="exclusive_image" />
      </div>
    </div>
  )
}

export default Offers
