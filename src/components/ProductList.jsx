import React, { useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from '../redux/slice/ProductSlice';
import Product from './Product';
import '../css/ProductPage.css'

function ProductList() {

    const dispatch = useDispatch();
    var { products } = useSelector((store) => store.product);
    useEffect(() => {
        dispatch(getAllProducts());
    }, [])
    const { filteredProducts } = useSelector((store) => store.product);

    if (filteredProducts.length > 0) {
        products = filteredProducts;
        console.log(filteredProducts)
    }

    return (
        <div className='productPage'>
            {
                products && products.map((product) => (
                    <Product key={product.id} product={product} />
                ))
            }
        </div>
    )
}

export default ProductList