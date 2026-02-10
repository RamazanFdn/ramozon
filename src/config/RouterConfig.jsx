import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import ProductDetail from '../components/ProductDetail'
import Basket from '../pages/Basket'


function RouterConfig() {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/product-detail/:id' element={<ProductDetail />} />
            <Route path='/basket' element={<Basket />} />
        </Routes>
    )
}

export default RouterConfig