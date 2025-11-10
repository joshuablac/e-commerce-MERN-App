import React from 'react';

const Description = () => {
  return (
    <div className='my-20 mx-44'>
      <div className='flex'>
        <div className='flex items-center justify-center text-[16px] font-semibold w-[171px] h-[70px] border border-[#d0d0d0]'>Description</div>
        <div className='bg-[#fbfbfb] text-[#555] w-34 text-center  place-content-center'>Reviews (122)</div>
      </div>
      <div className='flex flex-col gap-6 border border-[#d0d0d0] p-[48px] pb-[70px]'>
        <p>
          An e-commerce website is an online platform that facilitate buying and
          selling of products or services over the internet serves as a virtual
          marketplace where businesses and individual showcase their products,
          interact with customers, and conduct transactions without the need for
          a physical presence. E-com websites have gained immense popularity due
          to their convenient accessibility, and the global reach they offer.
        </p>
        <p>
          E-commerce websites typically display products or services a detailed
          descriptions, images, prices, and any available var (e.g., sizes,
          colors). Each product usually has its own dedi with relevant
          information.
        </p>
      </div>
    </div>
  );
};

export default Description;
