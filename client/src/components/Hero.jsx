import React from 'react';
import hero_image from '../assets/hero_image.png'
import arrow_png from '../assets/arrow.png'
const Hero = () => {
  return (
    <div className='w-full bg-gradient-to-b from-[#fde1ff] to-60% to-[#e1ffea22] flex md:flex-row justify-center items-center md:gap-0 gap-10'>
      <div className=' flex flex-1 flex-col lg:pl-50 pl-10 items-start text-start w-full justify-start  gap-1 '>
        <p className='text-2xl font-bold w-auto'>NEW ARRIVALS ONLY</p>
        <div className='text-[#171717] lg:text-8xl text-5xl font-bold'>
          <div>new 👋 </div> <div>collections</div> <div>for everyone</div>
        </div>

        <div className='flex justify-center items-center gap-4 w-[310px] h-17 rounded-[75px] mt-8 cursor-pointer active:bg-[#d32323] bg-[#ff4141] text-white text-2xl font-medium'>
            latest collection <img src={arrow_png} alt="" />
        </div>
      </div>
      <div className='flex flex-1  pt-5 justify-center items-center'>
<img src={hero_image} alt="heroimage" className='w-[300px] h-[500px] md:w-auto md:h-auto' />
      </div>
    </div>

  );
};

export default Hero;
