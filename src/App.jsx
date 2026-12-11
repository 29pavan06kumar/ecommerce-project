import axios from 'axios';
import { Routes , Route  } from 'react-router';
import './App.css';
import { useState,useEffect } from 'react';
import { HomePage } from './pages/home/HomePage.jsx';
import { CheckoutPage } from './pages/Checkout/CheckoutPage.jsx';
import { OrdersPage } from './pages/orders/OrdersPage.jsx';
import { TrackingPage } from './pages/TrackingPage.jsx';
import { Error } from './pages/Error.jsx';

function App() {
   const [cart , setCart] = useState([]);
  
   const loadCart = async()=>{
   const response= await axios.get('/api/cart-items?expand=product');

   
   
      setCart(response.data);
   
    }
   
   useEffect(()=>{
    
    loadCart();
    },[]);

    console.log('App:', typeof loadCart);

  return (
    <Routes>
      <Route index element = {<HomePage cart={cart}  loadCart={loadCart}/>}></Route>
      <Route path = "checkout" element = {<CheckoutPage  cart={cart} />}></Route>
      <Route path = "orders" element = {<OrdersPage cart={cart} />}></Route>
       <Route path = "tracking" element = {<TrackingPage />}></Route>

       <Route path = "*" element = {<Error />}></Route>
      
    </Routes>
      
    
  )
}

export default App
