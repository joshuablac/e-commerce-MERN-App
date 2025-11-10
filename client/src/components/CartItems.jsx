import React, { useState } from 'react';
import { ShopContext } from '../context/ShopCategory';
import { useContext } from 'react';
import remove_icon from '../assets/cart_cross_icon.png';
const CartItems = () => {
  const { all_Product, removeFromCart, cartItem,getTotal } =
    useContext(ShopContext);

  return (
    <div className='mt-[100px] mx-[170px] '>
      <div className='grid grid-cols-[0.5fr_2fr_1fr_1fr_1fr_1fr] items-center gap-[75px] py-5 text-[#454545] text-[18px] font-semibold'>
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {all_Product.map((e) => {
        if (cartItem[e.id] > 0) {
          return (
            <div className=' mx-[10px] '>
              <div className='grid grid-cols-[0.5fr_2fr_1fr_1fr_1fr_1fr] items-center gap-[75px] py-5 text-[#454545] text-[18px] font-semibold'>
                <img src={e.image} alt='' />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className='w-[64px] h-[50px] border-2 border-[#ebebeb] bg-[#fff]'>
                  {cartItem[e.id]}
                </button>
                <p>{e.new_price * cartItem[e.id]}</p>
                <img
                  src={remove_icon}
                  alt=''
                  onClick={() => removeFromCart(e.id)}
                  className='cursor-pointer'
                />
              </div>
              <hr className='h-1 bg-[#e2e2e2] border-none' />
            </div>
          );
        }
        return null;
      })}
      <div className='flex my-24'>
        <div className='flex-1 flex flex-col mr-[200px] ml-6'>
          <h1 className='text-2xl font-semibold'>Cart Totals</h1>
          <div className='w-[80%]'>
            <div className='flex justify-between py-[15px]'>
              <p>SubTotal</p>
              <p>${getTotal()}</p>
            </div>
            <hr />
            <div className='flex justify-between py-[15px]'>
              <p>Shipping Free</p>
              <p>Free</p>
            </div>
            <hr />
            <div className='flex justify-between py-[15px] font-black'>
              <h3>Total</h3>
              <h3>${getTotal()}</h3>
            </div>
          </div>
          <button className='w-[262px] h-[58px] outline-none border-none bg-[#ff5a5a] text-white text-[16px] font-semibold cursor-pointer'>PROCEED TO CHECKOUT</button>
        </div>
        <div className='flex-1 text-[16px font-medium'>
            <p className='text-[#555]'>If you have a promo code, Enter it here</p>
            <div className='w-[504px] mt-4 pl-5 h-[58px] bg-[#eaeaea] flex'>
                <input type="text" placeholder='Enter Code' className='border-none outline-none bg-transparent text-[16px] w-[330px] h-[50px]'/>
                <button className='w-[170px] h-[58px] text-[16px] bg-black text-white cursor-pointer'>Submit</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
