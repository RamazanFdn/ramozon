import '../css/Basket.css';
import { MdDeleteForever } from "react-icons/md";
import { useDispatch } from "react-redux";
import { removeFromBasket } from '../redux/slice/BasketSlice';


function BasketItem({ product }) {
    const { description, image, price, title, amount } = product;
    const dispatch = useDispatch();

    return (
        <>
            <div className="basket-item">
                <div className='basket-item-image'>
                    <img src={image}></img>
                </div>
                <div className='basket-item-info'>
                    <p>{title}</p>
                    <p>{description}</p>
                    <p>{price} $ </p>
                    <p>Adet: {amount}</p>
                    <div className='delete-icon'>
                        <MdDeleteForever onClick={() => dispatch(removeFromBasket(product))} />
                    </div>
                    <p>TOPLAM TUTAR: {amount * price} $</p>
                </div>
            </div>
        </>
    )
}

export default BasketItem