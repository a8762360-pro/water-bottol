import React, { use, useEffect, useState } from 'react';
import Bottol from '../bottol/bottol';
import './bottols.css'
import { addStoreCart, getStorCart, removeFromCart } from '../../utilitis/localStorage';
import Cart from '../cart/cart';


const BBottols = ({ bottolePromise }) => {
    const [cart, setCart] = useState([]);

    const botols = use(bottolePromise);  //

    // usEffect
    useEffect(() => {

        const storedCardIds = getStorCart();
        console.log(storedCardIds, botols)

        const saveCart = [];
        for (let id of storedCardIds) {
            console.log(id)
            const cartBottol = botols.find(bottol => bottol.id === id);
            if (cartBottol) {
                saveCart.push(cartBottol)
            } 
        }
        console.log('card', saveCart)
        setCart(saveCart);
    }, [botols])

    const handleBottol = (bottol) => {
        const newCart = [...cart, bottol];
        setCart(newCart)
        addStoreCart(bottol.id)
        console.log(bottol.id)
    }

    // remove id
    const handleRemoveId = id =>{
        console.log('remove id', id)
        const editeCard = cart.filter(bottol => bottol.id !== id);
        setCart(editeCard);
        removeFromCart(id)
    }

    // console.log(botols)
    return (
        <div>
            <h3>Bottols : {botols.length}</h3>
            <h3>Addeded cart : {cart.length}</h3>
            <Cart handleRemoveId={handleRemoveId} cart={cart}></Cart>
            <div className='bottols'>
                {
                    botols.map(bottol => <Bottol
                        key={bottol.id}
                        handleBottol={handleBottol}
                        bottol={bottol}></Bottol>)
                }
            </div>
        </div>
    );
};

export default BBottols;