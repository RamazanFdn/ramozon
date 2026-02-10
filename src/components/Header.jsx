import { useEffect, useState } from 'react'
import '../css/Header.css';
import logo from '../images/logo.png';
import { FaShoppingBasket } from "react-icons/fa";
import { FaMoon } from "react-icons/fa";
import { MdOutlineWbSunny } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import Badge from '@mui/material/Badge';
import { useDispatch, useSelector } from "react-redux";
import { FaSearch } from "react-icons/fa";
import { clearFilter, setFilteredProducts } from '../redux/slice/ProductSlice';



function Header() {

    const [theme, setTheme] = useState(true)
    const navigate = useNavigate();
    const { products } = useSelector((store) => store.basket);
    const numberOfElements = products.length;
    const [input, setInput] = useState("");
    const dispatch = useDispatch();
    useEffect(() => {

    }, [numberOfElements])
    const changeTheme = () => {
        const root = document.getElementById("root");
        if (theme) {
            root.style.backgroundColor = "#000";
            root.style.color = "#fff"

        }
        else {
            root.style.backgroundColor = "#fff";
            root.style.color = "#000"
        }
        setTheme(!theme);
    }
    const goHome = () => {
        dispatch(clearFilter());
        navigate("/")
    }
    return (
        <div className='header'>
            <div className='logo-container'>
                <img style={{ cursor: 'pointer' }} onClick={() => goHome()} src={logo} className='logo' />
                <p className='logo-text'>Ramozon.com</p>
            </div>
            <div className="header-input">
                <p>10.000'den fazla ürün arasında arama yapın: </p>
                <div className='search-bar'>
                    <input style={{ padding: 0 }} className="search-input" type="text" placeholder='arama yapın ' onChange={(e) => { setInput(e.target.value) }} />
                    <FaSearch className="search-button" onClick={() => { dispatch(setFilteredProducts(input)); }} />
                </div>
                <div className='icon'>
                    <Badge style={{ margin: 0, padding: 0 }} badgeContent={numberOfElements} color="primary">
                        <FaShoppingBasket onClick={() => { navigate("/basket") }} />
                    </Badge>
                    {theme ? <FaMoon onClick={changeTheme} /> : <MdOutlineWbSunny onClick={changeTheme} />}
                </div>
            </div>

        </div>
    )
}

export default Header