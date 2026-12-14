
import React, { createContext, useEffect, useState } from 'react';



let CartContext = createContext();
  
export default function MainContext({ children }) {

    let [cart,setCart] = useState(() => JSON.parse(localStorage.getItem('cart')) || []);
    
    let data = {cart,setCart};
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart])
  return (
    <CartContext.Provider value={data}>
      {children}
    </CartContext.Provider>
  )
}
export { CartContext };
