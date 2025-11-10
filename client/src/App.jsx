import React from 'react';
import Navbar from './components/Navbar';
import Shop from './pages/Shop';
import ShopCategory from './pages/ShopCategory';
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Product from './pages/Product';
import Cart from './pages/Cart';
import LoginSignup from './pages/LoginSignup';
import Footer from './components/Footer';
import banner_men from './assets/banner_mens.png'
import banner_kids from './assets/banner_kids.png'
import banner_women from './assets/banner_women.png'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/men' element={<ShopCategory banner = {banner_men} category="men"/>} />
          <Route path='/women' element={<ShopCategory banner= {banner_women} category="women"/>} />
          <Route path='/kids' element={<ShopCategory banner= {banner_kids}  category="kid"/>} />
          <Route path='/product' element={<Product />}>
          <Route path=":productId" element={<Product />}/>
          </Route>
           <Route path="/cart" element={<Cart/>}/>
        <Route path="/login" element={<LoginSignup/>}/>
        </Routes>
       <Footer/>
      </BrowserRouter>
    </div>
  );
};

export default App;
