import {useCart} from '../context/cartContext.jsx';
import {Link} from 'react-router-dom';

export default function Cart(){

    const {cart,removeFromCart,updateQty} = useCart();

    const total = cart.reduce((sum,item)=> sum+item.price * item.qty,0);

    if(cart.length === 0){
        return(
            <h4 className='text-center py-5'>Cart is empty.</h4>
        )
    }
    return(
        <section className='py-5'>
              <div className="container">
                <h2 className='fw-bold mb-4'>Your cart</h2>
                {cart.map(item=>(<div className='d-flex align-items-center mb-3'>
                   <img src={item.image} width='80'/>
                   <div className='ms-3 flex-grow-1'>
                    <h6>{item.title}</h6>
                    <p>₹{item.price}</p>
                   </div>
                   <input
                   type='Number'
                   value={item.qty}
                   min='1'
                   className='form-control w-25 me-3'
                   onChange={(e)=>updateQty(item.id, Number(e.target.value))}
                   />
                   <button className='btn btn-danger' onClick={()=>removeFromCart(item.id)}>Remove</button>
                </div>))}
                <div className='col-lg-4'>
                 <div className="card shadow-lg">
                    <div className="card-body">
                        <h5 className='fw-bold mb-3'>Order summary</h5>
                        <p>Items:{''}
                            <strong> {cart.length}</strong>
                        </p>

                        <p className='fs-5 fw-bold'>
                            Total: ₹{total}
                        </p>

                     <Link to='/checkout' className='btn btn-dark w-100'>
                     Proceed to checkout
                     </Link>

                    </div>

                 </div>
                </div>
              </div>

        </section>
    )
}