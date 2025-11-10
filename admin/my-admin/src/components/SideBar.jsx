import React from 'react';
import { Link } from 'react-router-dom';
import add_product from '../assets/Product_Cart.svg';
import list_product from '../assets/Product_List_icon.svg';
const SideBar = () => {
  return (
    <div className='flex flex-col pt-[30px] gap-[20px] w-full max-w-[250px] h-[100vh] bg-white'>
      <Link to={'/'}>
        <div className='flex items-center justify-center mx-[20px] py-[5px] px-[10px] rounded-[6px] bg-[#f6f6f6] shadow-md gap-[20px] cursor-pointer'>
          <img src={add_product} alt='' />
          <p>Add </p>
        </div>
      </Link>
       <Link to={'/listproduct'}>
        <div className='flex items-center justify-around mx-[20px] py-[13px] mt-6 px-[17px] rounded-[6px] bg-[#f6f6f6] shadow-md gap-[20px] cursor-pointer'>
          <img src={list_product} alt='' />
          <p>Product List</p>
        </div>
      </Link>
    </div>
  );
};

export default SideBar;
