import React from 'react';
import './cart.css'

const Cart = ({ cart, handleRemoveId }) => {
    console.log(cart)
    return (
        <div className='cart-container'>
            {
                cart.map(bottol => <div key={bottol.id}>
                    <img src={bottol.img} alt="" />
                    <button onClick={() => handleRemoveId(bottol.id)} >X</button>
                </div>)
            }
        </div>
    );
};

export default Cart;