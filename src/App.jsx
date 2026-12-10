import { Routes , Route  } from 'react-router';
import './App.css'
import { HomePage } from './pages/HomePage.jsx';
import { CheckoutPage } from './pages/CheckoutPage.jsx';

function App() {
  

  return (
    <Routes>
      <Route index element = {<HomePage />}></Route>
      <Route path = "checkoutPage" element = {<CheckoutPage />}></Route>
      
    </Routes>
      
    
  )
}

export default App
