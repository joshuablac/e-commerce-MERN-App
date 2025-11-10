import React, { useEffect, useState } from 'react';
import remove_icon from '../assets/cross_icon.png'

const ListProduct = () => {
  const [allProducts, setAllProducts] = useState([]);
  const fetchInfo = async () => {
    await fetch('http://localhost:4000/allproducts').then((res) =>
      res.json().then((data) => setAllProducts(data))
    );
  };
  const removeItem =async (id)=>{
    await fetch('http://localhost:4000/removeproduct',{
    method:'POST',
    headers:{
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body:JSON.stringify({id:id})
  }).then((res)=> res.json()).then((data)=>{data.success ? alert('Product Added'):alert('failed')})
}
  
  useEffect(() => {
    fetchInfo();
  }, []);
  return (
    <div className='flex flex-col items-center w-full h-[740px] py-[10px] px-[50px] m-[30px] rounded-[6xl] bg-white'>
      <h1>All Products List</h1>
      <div className='grid grid-cols-[0.5fr_2fr_1fr_1fr_1fr_1fr] items-center gap-[75px] py-5 text-[#454545] text-[18px] font-semibold'>
        <p>Products</p>
        <p>Title</p>
        <p>Old price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>
      </div>
      <div>
        <hr />
        <div>
          {allProducts.map((e, index) => {
            return (
              <div className=' mx-[10px] ' key={index}>
                <div className='grid grid-cols-[0.5fr_2fr_1fr_1fr_1fr_1fr] items-center gap-[75px] py-5 text-[#454545] text-[18px] font-semibold'>
                  <img src={e.image} alt='' />
                  <p>{e.name}</p>
                  <p>${e.old_price}</p>
                  <p className='w-[64px] h-[50px] border-2 border-[#ebebeb] bg-[#fff]'>
                    {e.new_price}
                  </p>
                  <p>{e.category}</p>
                  <img
                    src={remove_icon}
                    alt=''
                    onClick={() => removeitem(e.id)}
                    className='cursor-pointer'
                  />
                </div>
                <hr className='h-1 bg-[#e2e2e2] border-none' />
              </div>
            );
          })}
        </div>
      </div>
    </div>
   )}


export default ListProduct;
