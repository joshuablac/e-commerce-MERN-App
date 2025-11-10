import React, { useContext } from 'react';
import star_icon from '../assets/star_icon.png';
import star_dull_icon from '../assets/star_dull_icon.png';
import { ShopContext } from '../context/ShopCategory';

const ProductDisplay = (props) => {
  const {addToCart} = useContext(ShopContext);
  const { product } = props;
  return (
    <div className='flex mx-40'>
      <div className='flex gap-4'>
        <div className='flex flex-col gap-4'>
          <img src={product.image} alt='' className='h-40 w-50'/>
          <img src={product.image} alt='' className='h-40'/>
          <img src={product.image} alt='' className='h-40'/>
          <img src={product.image} alt='' className='h-40'/>
        </div>
        <div className=' w-full h-[700px]'>
          <img src={product.image} alt='' className='w-[580px]'/>
        </div>
      </div>
      <div className='mx-16 flex flex-col'>
        <h1 className='text-[#3d3d3d] text-[40px] font-bold '>{product.name}</h1>
        <div className='flex items-center mt-3 gap-1.5 text-[#1c1c1c] text-2xs '>
          <img src={star_icon} alt='' />
          <img src={star_icon} alt='' />
          <img src={star_icon} alt='' />
          <img src={star_icon} alt='' />
          <img src={star_dull_icon} alt='' />
          <p>(122)</p>
        </div>
        <div className='flex mx-5 gap-8 text-2xl font-bold mt-3'>
          <div className='text-[#8c8c8c] font-medium line-through'>${product.old_price}</div>
          <div>${product.new_price}</div>
        </div>
        <div className='mt-4'>
          A lightweight, usually knitted, pullover shirt, close-fitting and with
          a round neckline and short sleeves, worn as an undershirt or outer
          garment.
        </div>
        <div>
            <h1 className='mt-12 text-[#656565] text-xl font-semibold '>Select Size</h1>
            <div className='flex my-8 gap-5'>
                <div className='py-4 px-6 bg-[#fbfbfb] border border-[#fbfbfb] rounded-[3px] cursor-pointer'>S</div>
                <div className='py-4 px-6 bg-[#fbfbfb] border border-[#fbfbfb] rounded-[3px] cursor-pointer'>M</div>
                <div className='py-4 px-6 bg-[#fbfbfb] border border-[#fbfbfb] rounded-[3px] cursor-pointer'>L</div>
                <div className='py-4 px-6 bg-[#fbfbfb] border border-[#fbfbfb] rounded-[3px] cursor-pointer'>XL</div>
                <div className='py-4 px-6 bg-[#fbfbfb] border border-[#fbfbfb] rounded-[3px] cursor-pointer'>XXL</div>
            </div>
        </div>
        <button onClick={()=>addToCart(product.id)} className='py-5 px-10 w-[200px] text-[16px] font-semibold text-white bg-[#ff4141] mb-10 border-none outline-none cursor-pointer'>ADD TO CART</button>
        <p><span>Category:</span>Women, T-shirt, Crop Top</p>
        <p><span>Tags:</span>Modern,Latest</p>
      </div>
    </div>
  );
};

export default ProductDisplay;
