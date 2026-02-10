import React, { useEffect } from 'react'
import ProductList from '../components/ProductList'
import { useDispatch } from 'react-redux'
import { clearFilter } from '../redux/slice/ProductSlice';

function Home() {

    return (
        <ProductList />
    )
}

export default Home