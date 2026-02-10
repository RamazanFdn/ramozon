import { useDispatch, useSelector } from "react-redux";
import '../css/Basket.css'
import { FaShoppingBasket } from "react-icons/fa";
import BasketItem from "../components/BasketItem";

function Basket() {
    const { products } = useSelector((store) => store.basket);
    const calculateTotalPrice = () => {
        var totalPrice = 0;
        products && products.map((product) => {
            totalPrice += product.price * product.amount;
        })
        return totalPrice;
    }
    return (
        <>
            {products.length == 0 ?
                <div className='basket-empty'>
                    <FaShoppingBasket />
                    SEPETİNİZ ŞUAN BOŞ
                </div>

                :
                <div className='basket'>
                    <div>
                        {products && products.map((product) => (
                            <BasketItem key={product.id} product={product} />
                        ))}
                    </div>
                    <div>

                        SEPET TOPLAMI: {calculateTotalPrice().toFixed(2)} $
                    </div>
                </div>}
        </>
    )
}

export default Basket