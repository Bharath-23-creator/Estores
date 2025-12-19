import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom';
import { CartProvider } from './context/cartContext.jsx';
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import './index.css';
import { WishlistProvider } from './context/wishlistContext.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
       <CartProvider>
       <WishlistProvider>
       <App/>
       <ToastContainer position='top-right' closeButton={false} autoClose={3000}/>
       </WishlistProvider>
       </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
