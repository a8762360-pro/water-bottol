import React from 'react';
import './bottol.css'

const Bottol = ({bottol,handleBottol}) => {
    // console.log(bottol)
    const { img, name, id, price, stock } = bottol;
    return (
        <div className='bottol'>
                <h4>Id : {id}</h4>
                <h3>Name : {name}</h3>
                <img src={img} alt="" />
                <h5>Price : ${price}</h5>
                <h5>{stock} remaining</h5>
                <button onClick={() => handleBottol(bottol)} className='btn'>By Now</button>
        </div>
    );
};

export default Bottol;