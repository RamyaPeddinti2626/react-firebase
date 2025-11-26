
import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import CreateProduct from './CreateProduct'
import ProductList from './ProductList'


const NavBar = () => {
  return (
    <div>
        <BrowserRouter>
          <ul>
            <li><Link to = "/create">CreateProduct</Link></li>
             <li><Link to = "/product">ProductList</Link></li>
          </ul>
          <Routes>
            <Route path="/create" element={<CreateProduct/>}></Route>
            <Route path="/product" element={<ProductList/>}></Route>
          </Routes>
        </BrowserRouter>
      
    </div>
  )
}

export default NavBar;
