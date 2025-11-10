import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import cart from '../assets/cart_icon.png';
import nav_icon from '../assets/nav_dropdown.png';
import { ShopContext } from '../context/ShopCategory';
const Navbar = () => {
  const [focused, setFocused] = useState('');
  const [mobile, setMobile] = useState(false);
  const { getTotalNumber } = useContext(ShopContext);
  return (
    <div className='flex justify-between xl:p-4 pt-4 shadow-xs w-full xl:justify-around px-5'>
      <div className='flex items-start xl:gap-2.5 relative'>
        <img src={logo} alt='' />
        <p className='text-[#171717] xl:text-4xl text-2xl font-bold'>SHOPPER</p>
      </div>
       <div className='absolute left-[80%] xl:hidden ' onClick={()=>setMobile(!mobile)}>
            <img src={nav_icon} alt="" />
          </div>
      <div className={`flex  justify-center bg-white items-center xl:gap-80 flex-col xl:flex-row w-40 h-120 xl:w-auto xl:h-auto shadow-xl xl:shadow-none xl:relative z-50 absolute top-21 xl:left-0 xl:top-0  -left-[100%] ${mobile? 'left-0': '-left-[100%]'} transition-all ease-in-out duration-500`}>
        <ul className='flex items-center list-none gap-15 text-[#626262] font-medium flex-col xl:flex-row '>
          <Link to='/'>
            {' '}
            <li
              id='shop'
              className={`active:border-b-3 rounded-xl border-[#ff4141] py-2 px-4 cursor-pointer ${
                focused === 'shop'
                  ? 'border-b-3 -mt-5 rounded-xl border-[#ff4141] py-2 px-4 '
                  : 'border-none'
              }`}
              onClick={(e) => setFocused(e.target.id)}
            >
              Shop
            </li>{' '}
          </Link>
          <Link to='/men'>
            <li
              id='men'
              className={`active:border-b-3 rounded-xl border-[#ff4141] py-2 px-4 cursor-pointer ${
                focused === 'men'
                  ? 'border-b-3 rounded-xl -mt-5 border-[#ff4141] py-2 px-4 '
                  : 'border-none'
              }`}
              onClick={(e) => setFocused(e.target.id)}
            >
              Men
            </li>
          </Link>
          <Link to='/women'>
            <li
              id='women'
              className={`active:border-b-3 rounded-xl border-[#ff4141] py-2 px-4 cursor-pointer ${
                focused === 'women'
                  ? 'border-b-3 rounded-xl -mt-5 border-[#ff4141] py-2 px-4 '
                  : 'border-none'
              }`}
              onClick={(e) => setFocused(e.target.id)}
            >
              Women
            </li>
          </Link>
          <Link to='/kids'>
            <li
              id='kids'
              className={`active:border-b-3 rounded-xl border-[#ff4141] py-2 px-4 cursor-pointer ${
                focused === 'kids'
                  ? 'border-b-3 rounded-xl -mt-5 border-[#ff4141] py-2 px-4 '
                  : 'border-none'
              }`}
              onClick={(e) => setFocused(e.target.id)}
            >
              Kids
            </li>
          </Link>
        </ul>
        <div className='xl:flex xl:gap-5 justify-center mx-auto  xl:ml-0 items-center w-full place-content-center place-items-center grid '>
          <button className='xl:w-40 xl:h-12 px-5 py-1 mx-auto  outline-none border border-[#7a7a7a] rounded-4xl text-[#515151] text-2xl cursor-pointer font-medium active:bg-[#f3f3f3]'>
            <Link>Login</Link>
          </button>
          <div className='flex xl:relative absolute -top-15 left-75 xl:left-0 xl:top-0 w-10'>
            <Link to='/cart'>
              <div className=''>
                <img src={cart} alt='' className=''/>
              </div>
            </Link>
            <div className='w-6 h-6 flex justify-center items-center -ml-4 -mt-2 rounded-xl text-2xs bg-red-600 text-white '>
              {getTotalNumber()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
