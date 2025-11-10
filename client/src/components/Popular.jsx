import React from 'react'
import Items from './items'
import data_product from '../assets/data'
const Popular = () => {
  return (
    <div className='flex flex-col gap-8 xl:justify-center items-center '>
      <div className='flex justify-center items-start w-full  xl:max-w-screen xl:justify-center text-center'><h1 className='font-bold text-5xl '>POPULAR IN WOMEN</h1></div>
      
      <hr className='w-50 border-4 rounded-xl shadow-xs'/>
      <div className='grid xl:grid-cols-4 mt-10 gap-7 grid-cols-2 '>
{data_product.map((single,index)=>(
<Items id={single.id} key={index} {...single}/>
))}
        
      </div>
    </div>
  )
}

export default Popular
