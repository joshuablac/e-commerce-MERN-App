import React from 'react'
import { ShopContext } from '../context/ShopCategory'
import { useContext } from 'react'
import { useParams } from 'react-router-dom'
import BreadCrum from '../components/BreadCrum'
import ProductDisplay from '../components/ProductDisplay'
import Description from '../components/Description'
import RelatedProduct from '../components/RelatedProduct'

const Product = () => {
  const { all_Product } = useContext(ShopContext);
  
  const {productId}=useParams()
  console.log(productId)
  const product = all_Product.find((e)=>e.id===Number(productId))
  return (
    <div >
      <BreadCrum product={product}/>
      <ProductDisplay product={product}/>
      <Description/>
      <RelatedProduct/>
    </div>
  )
}

export default Product
