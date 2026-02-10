import '../css/ProductCard.css'
import { useNavigate } from 'react-router-dom'

function Product({ product }) {

    const navigate = useNavigate();

    const { category, description, id, image, price, title } = product;
    return (
        <div className='product-card'>
            <img className="product-image" src={image} alt="" />
            <div className='product-info'>
                <p>{title}</p>
                <h3>{price} $</h3>
            </div>
            <div>
                <button className='detail-button' onClick={() => navigate("/product-detail/" + id)}>Product Detail</button>
            </div>
        </div>
    )
}

export default Product