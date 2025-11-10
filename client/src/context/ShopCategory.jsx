import React, { useState } from 'react';
import { createContext } from 'react';
import all_Product from '../assets/all_product';

export const ShopContext = createContext(null);
export const slideIn = (direction, type, delay, duration) => {
  return {
    hidden: {
      x: direction === 'left' ? '-100%' : direction === 'right' ? '100%' : 0,
      y: direction === 'up' ? '100%' : direction === 'down' ? '100%' : 0,
    },
    show: {
      x: 0,
      y: 0,
      transition: {
        type: type,
        delay: delay,
        duration: duration,
        ease: 'easeOut',
      },
    },
  };
};
const DisplayCount = () => {
  let cart = {};
  for (let index = 0; index < all_Product.length + 1; index++) {
    cart[index] = 0;
  }
  return cart;
};

const ShopCategory = (props) => {
  const [cartItem, setCartItem] = useState(DisplayCount());
  const [check, setCheck] = useState('');
  const addToCart = (itemId) => {
    setCartItem((obj) => ({ ...obj, [itemId]: obj[itemId] + 1 }));
    console.log(cartItem, itemId);
    setCheck('added again');
  };
  const getTotal = () => {
    let total = 0;
    for (const item in cartItem) {
      console.log(item, cartItem[item]);
      if (cartItem[item] > 0) {
        console.log(cartItem[item], item);
        let infoItem = all_Product.find((e) => e.id === Number(item));
        total += infoItem.new_price * cartItem[item];
        console.log(infoItem);
      }
    }
    return total;
  };
  const getTotalNumber = () => {
    let totalNumber = 0;
    for (const item in cartItem) {
      if (cartItem[item] > 0) {
      totalNumber+=cartItem[item]
      }
    }
    return totalNumber;
  };
  const removeFromCart = (itemId) => {
    setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };
  console.log(cartItem);
  const createdProduct = {
    all_Product,
    getTotalNumber,
    addToCart,
    removeFromCart,
    cartItem,
    getTotal,
  };
  return (
    <ShopContext.Provider value={createdProduct}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopCategory;
