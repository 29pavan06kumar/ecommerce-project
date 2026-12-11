import { Routes , Route  } from 'react-router';
import './App.css'
import { HomePage } from './pages/HomePage.jsx';
import { CheckoutPage } from './pages/Checkout/CheckoutPage.jsx';
import { OrdersPage } from './pages/OrdersPage.jsx';
import { TrackingPage } from './pages/TrackingPage.jsx';
import { Error } from './pages/Error.jsx';

function App() {
  

  return (
    <Routes>
      <Route index element = {<HomePage />}></Route>
      <Route path = "checkout" element = {<CheckoutPage />}></Route>
      <Route path = "orders" element = {<OrdersPage />}></Route>
       <Route path = "tracking" element = {<TrackingPage />}></Route>

       <Route path = "*" element = {<Error />}></Route>
      
    </Routes>
      
    
  )
}

export default App
