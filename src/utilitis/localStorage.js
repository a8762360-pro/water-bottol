const getCartFromLocalStorage = () => {
    const StorageCartString = localStorage.getItem('cart');

    if (StorageCartString) {
        const storedCart = JSON.parse(StorageCartString);
        return storedCart;
    }
    return [];
}


const addItemToLocalStorage = (id) => {
    const cart = getCartFromLocalStorage();
    const newCart = [...cart, id];
    saveToLocalStorag(newCart)
}
const saveToLocalStorag = cart => {
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringified)
}

// local storage card delet
const removeFromLocalStorage = id => {
    const storedcard = getCartFromLocalStorage();
    const remaingCart = storedcard.filter(storedId => storedId !== id);
    saveToLocalStorag(remaingCart);
    
}

export {
    getCartFromLocalStorage as getStorCart,
    addItemToLocalStorage as addStoreCart,
    removeFromLocalStorage as removeFromCart
}