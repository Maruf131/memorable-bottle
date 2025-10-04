import React from 'react';
import './Bottle.css'

const SingleBottle = ({ bottle, handleAddToCart }) => {
    const { img, name, price } = bottle;

    return (
        <div className='bottle-container'>
            <img src={img} alt="" />
            <h3>{name}</h3>
            <p>$ {price}</p>
            <button onClick={() => handleAddToCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default SingleBottle;