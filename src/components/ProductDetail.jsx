import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom"
import { setSelectedProduct } from "../redux/slice/ProductSlice";
import { addToBasket } from "../redux/slice/BasketSlice";
import { useEffect, useState } from "react";
import '../css/ProductDetail.css'
import { FaPlusCircle } from "react-icons/fa";
import { FaMinusCircle } from "react-icons/fa";
import PageNotFound from "../pages/PageNotFound";

function ProductDetail() {
    const { id } = useParams();
    const { products, selectedProduct } = useSelector((store) => store.product);
    const dispatch = useDispatch();
    const { category, description, image, price, title } = selectedProduct;
    useEffect(() => {
        findProduct();
    }, [])

    const [amount, setAmount] = useState(1);
    const [load, setLoad] = useState(false);

    const addToBaskett = () => {
        const payload = {
            id,
            category,
            description,
            image,
            price,
            title,
            amount
        }
        dispatch(addToBasket(payload));
    }
    const findProduct = () => {
        products && products.map((product) => {
            setLoad(true);
            if (product.id == id) {
                dispatch(setSelectedProduct(product));
            };
        })
    }
    return (

        <>
            {load ?
                <div className="product-detail">
                    <div>
                        <img className="product-detail-image" src={image} alt="" />
                    </div>
                    <div className="product-detail-info">
                        <h1 className="title">{title}</h1>
                        <h3 className="description">{description}</h3>
                        <h4>{price} $</h4>
                        <div className="amount-buttons">
                            <FaPlusCircle style={{ cursor: "pointer" }} onClick={() => { setAmount(amount + 1) }} /> <span>{amount}</span> <FaMinusCircle style={{ cursor: "pointer" }} onClick={() => { if (amount > 1) setAmount(amount - 1) }} />
                        </div>
                        <button className="add-button" onClick={addToBaskett}>Sepete ekle</button>
                    </div>
                </div>
                : <PageNotFound />}
        </>
    )
}

export default ProductDetail