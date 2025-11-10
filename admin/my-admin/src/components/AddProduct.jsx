import React from 'react'
import upload_area from '../assets/upload_area.svg'
import { useState } from 'react'

const AddProduct = () => {

    const [image, setImage]= useState(false)
    console.log(image)
    const [product, setProduct]=useState({
      name:'',
      image:'',
      category:'women',
      new_price:"",
      old_price:""
    })
    const imageHandler = (e)=>{
        setImage(e.target.files[0])
    }
    const changeHandler=(e)=>{
      setProduct({...product,[e.target.name]:e.target.value})
    }
    const addProduct=async()=>{
let responseData;
let formdata = new FormData();
formdata.append('product', image)
await fetch('http://localhost:4000/upload',{
  method:'POST',
  headers:{
    Accept: 'application/json'
  },
  body:formdata,
}).then((res)=> res.json()).then((data)=>{responseData=data})
if(responseData.success){
  product.image =  responseData.image_url;
  await fetch('http://localhost:4000/addproduct',{
    method:'POST',
    headers:{
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body:JSON.stringify(product)
  }).then((res)=> res.json()).then((data)=>{data.success ? alert('Product Added'):alert('failed')})
}
    }
  return (
    <div className='box-border w-full max-w-[800px] py-[30px] px-[50px] flex flex-col gap-5 my-[20px] mx-[30px] rounded-[6px] bg-white'>
      <div className='w-full text-[#7b7b7b] text-[16px]'>
        <p>Product title</p>
        <input type="text" name='name' placeholder='Type here' onChange = {changeHandler} className='form-input' value={product.name}/>
      </div>
      <div className='flex flex-col gap-5'>
        <div>
            <p>Price</p>
            <input type="text" name='old_price' placeholder='Type here'  onChange = {changeHandler} className='form-input' value={product.old_price}/>
        </div>
         <div>
            <p>Offer Price</p>
            <input type="text" name='new_price' placeholder='Type here'  onChange = {changeHandler}  className='form-input' value={product.new_price}/>
        </div>
      </div>
      <div>
        <p>Product Category</p>
        <select name="category" id="" value={product.category} className='p-[10px] w-[100px] h-[50px] text-[14px] text-[#7b7b7b] border border-[#7b7b7b8d] rounded-[4px]'>
            <option value="women">Women</option>
            <option value="men">Men</option>
            <option value="kid">Kid</option>
        </select>
      </div>
      <div>
        <label htmlFor="file-input">
            <img src={image?URL.createObjectURL(image):upload_area} alt="" className='h-[120px] w-[120px] rounded-[10px] object-contain my-[10px] ' />
        </label>
        <input type="file" name="image" onChange={imageHandler} id="file-input" hidden />
      </div>
      <button className='mt-[20px] w-[160px] h-[50px] rounded-[6px] bg-[#6079ff] border-none cursor-pointer text-white text-[16px] font-mono' onClick={()=>{addProduct()}}>ADD </button>
    </div>
  )
}

export default AddProduct
