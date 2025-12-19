import { createContext, useContext, useState, useEffect } from "react";
const wishlistContext = createContext();

export function WishlistProvider({children}) {
    const [wishlist,setWishlist] = useState(()=>{
      const storedWishlist = localStorage.getItem('wishlist')
      return storedWishlist ? JSON.parse(storedWishlist) : [];
    })

    useEffect(()=>{
      localStorage.setItem('wishlist',JSON.stringify(wishlist))
    },[wishlist])
   
    const toggleWishlist = (product)=>{
      const exists = wishlist.find(item=>item.id===product.id);
      if(exists){
        setWishlist(wishlist.filter(item=>item.id !== product.id))
      } else{
        setWishlist([...wishlist,product])
      }
    }
    return(
        <wishlistContext.Provider value={{wishlist,toggleWishlist}}>
            {children}
        </wishlistContext.Provider>
    );
}

export const useWishlist = ()=>useContext(wishlistContext);