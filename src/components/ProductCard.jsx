import {Link} from 'react-router-dom';
import { FiHeart } from "react-icons/fi";
import {useCart} from '../context/cartContext.jsx';
import {AiFillHeart} from 'react-icons/ai';
import { useWishlist } from '../context/wishlistContext.jsx';


export default function ProductCard({product}) {
    const {addToCart} = useCart();
    const {wishlist,toggleWishlist} = useWishlist();
    const isWishlisted = wishlist.some(item=>item.id===product.id);
    return(
        <div className="card product-card h-100 ">
       
        <Link to={`/product/${product.id}`}>
        <img src={product.image}
             alt={product.title}
             className="card-img-top"
        />
        </Link>
        
        <div className="card-body text-center">
            <h6 className="card-title">{product.title}</h6>
            <p className="fw-bold">₹ {product.price}</p>
            <div className='d-flex gap-4'>
            <button className='btn btn-dark px-4 addcart' onClick={()=> addToCart(product)}>Add to cart</button>
            <button className='btn fs-4 px-3 heart-icon'
            onClick={()=>toggleWishlist(product)}
            >
            {isWishlisted ? (
                <AiFillHeart className='text-danger fs-4'/>  
            ):(<FiHeart/>)}
                
            </button>
            </div>
        </div>
        </div>
    )
}
