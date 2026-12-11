import axios from 'axios';
import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import './CheckoutPage.css';
import { CheckoutHeader } from './CheckoutHeader.jsx';

import { OrderSummary } from './OrderSummary.jsx';
import { PaymentSummary } from './PaymentSummary.jsx';



export function CheckoutPage({ cart , loadCart }) {

  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    
    const fetchCheckoutData = async ()=>{
     let response= await axios.get('/api/delivery-options?expand = estimatedDeliveryTime')
      
        setDeliveryOptions(response.data);
      

  response= await  axios.get('/api/payment-summary')
      
        setPaymentSummary(response.data);
      
    }
    fetchCheckoutData();

    
  }, [cart]);

  return (
    <>
      <title>Checkout</title>

     
      <CheckoutHeader />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary  cart={cart} loadCart={loadCart} deliveryOptions={deliveryOptions}/>

          <PaymentSummary  paymentSummary={paymentSummary}
          loadCart={loadCart} />
        </div>
      </div>
    </>
  );
}