import React from 'react'
import View from './components/View'
import Navbar from './components/Navbar'
import AddProduct from './components/AddProduct'
import {Route,Routes} from 'react-router-dom'


const App = () => {
  return (
    <div>
      <Navbar/>
      
       
      
   
      <Routes>
      <Route path='/' element={<View/>}></Route>
      <Route path='/add' element={<AddProduct/>}></Route>
     </Routes> 
    </div>
  )
}

export default App
