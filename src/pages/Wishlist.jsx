import { useWishlist } from '../context/wishlistContext.jsx';
import {useCart} from '../context/cartContext.jsx';

export default function Wishlist(){
    const {wishlist, toggleWishlist} = useWishlist();
    const {addToCart} = useCart(); 
    if(wishlist.length===0){
        return(
            <h4 className='text-center py-5'>Wishlist is empty.</h4>
        )
    }
    return(
        <section className='py-5'>
           <div className="container">
            <h2 className='fw-bold mb-4'>My wishlist</h2>
            <div className='row g-4'>
              {wishlist.map((product)=>(
                <div key={product.id} className='col-sm-6 col-md-4 col-lg-3'>
                    <div className='card h-100 shadow-lg'>
                        <img src={product.image}
                        alt={product.title}
                        className='card-img-top'
                        />
                        <div className='card-body text-center'>
                            <h6 className='card-title'>{product.title}</h6>
                            <p className='fw-bold'>₹ {product.price}</p>
                        <div className='d-flex gap-2 justify-content-center'>
                            <button
                            className='btn btn-dark btn-sm'
                            onClick={()=>{
                                addToCart(product)
                                toggleWishlist(product)
                            }}
                            >Move to cart</button>
                            <button className='btn btn-outline-danger btn-sm' onClick={()=>{
                                toggleWishlist(product)
                            }}>Remove</button>
                        </div>
                        </div>
                    </div>
                </div>
              ))}
            </div>
           </div>
        </section>
    )
}