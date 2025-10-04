import { use, useState } from "react";
import './Bottles.css'
import SingleBottle from "../bottle/SingleBottle";


const Bottles = ({ bottlesPromise }) => {
    const bottles = use(bottlesPromise);
    const [cart, setCart] = useState([]);

    const handleAddToCart = (bottle) => {
        const newCart = [...cart, bottle];
        setCart(newCart)

    }

    return (
        <div >
            <h3>Bottles : {bottles.length}</h3>
            <p>Add Cart: {cart.length}</p>
            <div className="bottles-container">
                {
                    bottles.map(bottle => <SingleBottle key={bottle.id} handleAddToCart={handleAddToCart} bottle={bottle}></SingleBottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;