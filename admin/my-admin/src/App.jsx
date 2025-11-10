import React from 'react'
import Navbar from './components/Navbar'
import Admin from './pages/Admin'
import SideBar from './components/SideBar'
const App = () => {
  return (
    <div>
       <div className='bg-[#f6f6f6] h-[100vh]'>
      <Navbar/>
      <div>
      <div className='flex '>
        <SideBar/>
        {/* <AddProduct/> */} 
        </div>
        <div className='absolute top-[80px] left-[300px] right-0'>
        <Admin/>
        </div>
      </div>
      

    </div>
    </div>
   
  )
}

export default App
