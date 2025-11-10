import React from 'react'
import arrow_icon from '../assets/breadcrum_arrow.png'

const BreadCrum = (props) => {
    const {product} = props
  return (
    <div className='flex items-center gap-2 text-[#5e5e5e] text-3xs font-semibold my-14 mx-40 capitalize'>
      Home <img src={arrow_icon} alt="" />SHOP <img src={arrow_icon} alt="" /> {product.category} <img src={arrow_icon} alt="" />{product.name}
    </div>
  )
}

export default BreadCrum
