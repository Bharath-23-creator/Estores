import "./App.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import CategoryPage from "./pages/CategoryPage";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import { useState } from "react";
import Footer from "./components/Footer";
export default function App() {
  const [search,setSearch] = useState('');
  return (
    <>
      <Navbar search={search} setSearch={setSearch}/>
      <Routes>
        <Route path="/"
        element={
          <>
          {search===''&&
          <>
           <Hero/>
          <Categories/>
          </>
          }
          <Products search={search}/>
          </>      
        }   
        />
        <Route path="/products" element={<Products search={search}/>}/>
        <Route path="/:category" element={<CategoryPage/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/product/:id" element={<ProductDetails/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
      </Routes>
      <Footer/>
    </>
  );
}
