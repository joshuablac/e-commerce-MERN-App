import React from 'react';

const NewsLetter = () => {
  return (
    <div className='w-[82%] mb-32 bg-gradient-to-b from-0% from-[#fde1ff] to-60% to-[#e1ffea22] flex justify-center items-center mx-auto flex-col mt-15 gap-20'>
      <h1 className='text-[#454545] lg:text-[55px] mt-20 font-semibold text-[40px] px-5 text-center'>Get Exclusive Offers On Your Email</h1>

      <p className='text-[#454545] text-[22px] px-2 text-center'>
        Subscribe to our newsletter and stay updated 🎉🎉
      </p>
      <div className=' text-[22px]  text-white font-medium cursor-pointer  place-content-center text-center rounded-[80px] flex justify-center items-center lg:w-[710px] md:w-[500px] w-[400px] border border-[#e3e3e3]  '>
        <input type="email" placeholder='Your Email id' className='w-[500px] h-1rounded-full px-5 border-none outline-none text-[#616161] text-[16px]'/>
        <button className='w-[210px] md:h-[70px] h-[50px] text-[16px] bg-black text-white text-center rounded-[80px] cursor-pointer active:bg-black/75 '>Subscribe</button>
      </div>
    </div>
  );
};

export default NewsLetter;
