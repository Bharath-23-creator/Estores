import {useParams} from 'react-router-dom';
import products from '../data/Products.js';
import {useCart} from '../context/cartContext.jsx';
import { FiHeart } from 'react-icons/fi';


export default function ProductDetails(){
    const {id} = useParams();
    const {addToCart} = useCart();
    const product = products.find((item)=>item.id === Number(id));
    if(!product){
        return(
            <div className='container py-5 text-center'>
            <h3>Product not found</h3>
            </div>
        )
    }
   return(
    <section className='product-details py-5'>
      <div className="container">
        <div className="row align-items-center g-5">
           <div className='col-md-6'>
            <img src={product.image}
            alt={product.title}
            className='img-fluid rounded shadow-lg'
            />
           </div>

           <div className='col-md-6'>
              <h2 className='fw-bold'>{product.title}</h2>
              <p className='text-muted text-capitalize'>Category:{product.category}</p>
              <h4 className='fw-bold mb-3'>{product.price}</h4>
              <p className='text-muted'>Premium quality product designed for everyday comfort and style.</p>
           </div>
           <div className='d-flex gap-3'>
           <button className='btn btn-dark px-4' onClick={()=>addToCart(product)}>
            Add to cart
           </button>
           <button className='btn btn-outline-dark px-3'>
            <FiHeart/>
           </button>
           </div>
        </div>
      </div>
    </section>
   )
}