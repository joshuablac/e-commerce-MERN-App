import React from 'react';
import { ShopContext } from '../context/ShopCategory';
import { motion } from 'framer-motion';
import { useContext } from 'react';
import dropdown_icon from '../assets/dropdown_icon.png';
import { slideIn } from '../context/ShopCategory';
import Items from '../components/items';

const ShopCategory = (props) => {
  const { all_Product} = useContext(ShopContext);
  return (
    <div className='flex flex-col gap-5 justify-center items-center w-full'>
      <motion.div
        variants={slideIn('left', 'tween', 0.4, 1)}
         initial="hidden"
  animate="show">
      <img src={props.banner} alt='' className='w-[82%]'/>
      </motion.div>
      <div className='flex justify-between w-[82%] mt-6'>
        <div className='text-6xs '>
          <span className='font-bold '>Showing 1-12</span> &nbsp; out of 36 products
        </div>
        <div className='py-2.5 px-5 rounded-[40px] border border-[#888] flex  gap-2 justify-center items-center cursor-pointer'>
         <div> Sort by</div> <img src={dropdown_icon} alt=''className='w-3 h-2' />
        </div>
      </div>
      <div className='grid grid-cols-4 mt-10 gap-7'>
        {all_Product.map((single, index) => {
          if (props.category === single.category) {
            return <Items key={index} {...single} />;
          }
          else{
            return null
          }
        })}
      </div>
      <div className='flex justify-center items-center mt-20 mx-auto w-[233px] h-[69px] rounded-[75px] bg-[#ededed] text-[#787878] text-[18px] font-medium cursor-pointer'>
        Explore More
      </div>
    </div>
  );
};

export default ShopCategory;
