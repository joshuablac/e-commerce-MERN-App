import React from 'react'
import navLogo from '../assets/nav-logo.svg'
import navProfile from '../assets/nav-profile.svg'
const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-[15px] px-[60px] shadow-xl mb-[1px] bg-white'>
      <img src={navLogo} alt="" width='200px'/>
      <img src={navProfile} alt="" className='w-[75px]' />
    </div>
  )
}

export default Navbar
