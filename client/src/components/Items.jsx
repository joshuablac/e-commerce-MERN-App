import React from 'react';
import { motion, scale } from 'framer-motion';
import { Link } from 'react-router-dom';

const Items = (props) => {
  return (
    <Link to={`/product/${props.id}`}>
      {' '}
      <motion.div whileHover={{ scale: 1.03 }}>
        <div className='lg:w-[368px] transition ease-in cursor-pointer w-[300px]'>
          <img src={props.image} alt='' onClick={()=>scrollTo(0,0)}/>
          <p className='mt-1.5 text-gray-800 font-medium'>{props.name}</p>
          <div className='flex gap-5 hover:transform:scale(1.05) duration-6/10'>
            <div className='text-[#374151] text-[18px] font-semibold '>
              {props.new_price}
            </div>
            <div className='text-[#8c8c8c] text-[18px] font-medium line-through'>
              {props.old_price}
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default Items;
