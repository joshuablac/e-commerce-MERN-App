import React from 'react';
import logo from '../assets/logo.png';
import instagram from '../assets/instagram_icon.png';
import pintester from '../assets/pintester_icon.png';
import whatsapp from '../assets/whatsapp_icon.png';
const Footer = () => {
  return (
    <div className='flex flex-col gap-10 w-full justify-center items-center mt-20 '>
      <div className='flex items-center gap-2.5'>
        <img src={logo} alt='' />
        <p className='text-[#171717] text-4xl font-bold'>SHOPPER</p>
      </div>
      <ul className='flex md:gap-15 list-none text-[18px] text-[#434343] cursor-pointer font-medium justify-center items-center gap-10' >
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <div className='flex gap-5'>
        <div className='p-2.5 pb-1.5 bg-[#fbfbfb] border border-[#ebebeb] cursor-pointer rounded-lg'>
          {' '}
          <img src={instagram} alt='instagram' />
        </div>
        <div className='p-2.5 pb-1.5 bg-[#fbfbfb] border border-[#ebebeb] cursor-pointer rounded-lg'>
          <img src={pintester} alt='pinterest' />
        </div>
        <div className='p-2.5 pb-1.5 bg-[#fbfbfb] border border-[#ebebeb] cursor-pointer rounded-lg'>
          <img src={whatsapp} alt='whatsapp' />
        </div>
      </div>
      <div className='text-[20px] flex flex-col gap-8 w-full text-[#1a1a1a] mb-8 justify-center items-center'>
        <hr className='w-[80%] bg-[#e7e7e7] border-none h-[3px] rounded-[10px]'/>
        <p>Copyright @ 2023-All Right Reserved</p>
      </div>
    </div>
  );
};

export default Footer;
