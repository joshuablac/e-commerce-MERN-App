import React from 'react'
import Items from './items'
import data_product from '../assets/data'

const RelatedProduct = () => {
  return (
    <div>
      <div className='flex flex-col gap-8 justify-center items-center'>
            <h1 className='font-bold text-5xl'>Related Products</h1>
            <hr className='w-50 border-4 rounded-xl shadow-xs'/>
            <div className='flex gap-3'>
      {data_product.map((single,index)=>(
      <Items id={single.id} key={index} {...single}/>
      ))}
              
            </div>
          </div>
    </div>
  )
}

export default RelatedProduct
