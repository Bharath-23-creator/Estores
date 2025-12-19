import {useCart} from '../context/cartContext.jsx';
import { useState } from 'react';
import {useNavigate} from 'react-router-dom';
import { toast } from 'react-toastify';
export default function Checkout(){
    const {cart, clearCart} = useCart();
    const navigate = useNavigate();
    const total = cart.reduce((sum,item)=>sum+item.price*item.qty,0)

    const [ordered,setOrdered] = useState();

    const [address,setAddress] = useState({
        name:'',
        phone:'',
        street:'',
        city:'',
        pincode:'',
    });
    const handleChange = (e)=>{
        setAddress({...address,[e.target.name]:e.target.value,})
    }
    const placeholder = ()=>{
        if(
            !address.name ||
            !address.phone ||
            !address.street ||
            !address.city ||
            !address.pincode
        ){
           toast.error('Please fill all address fields')
            return;
        } 
            toast.success('Order placed successfully!');    
            clearCart();   
            setAddress({
                name:'',
                phone:'',
                street:'',
                city:'',
                pincode:'',
            })
            setOrdered(true)
    };
    if(ordered){
        return(
            <section className='py-5 text-center'>
                <div className="container">
                    <h2 className='fw-bold mb-3'>🎉 Thank you for your order!</h2>
                    <p className='text-muted mb-4'>Your order has been placed successfully.</p>
                    <button className='btn btn-primary px-4 shopbtn' onClick={()=>navigate('/')}>Continue shopping</button>
                </div>

            </section>
        )
    }
    return(
        <section className='py-5'>
                 <div className="container">
                    <h2 className='fw-bold mb-4'>Checkout</h2>
                    <div className="row">
                        <div className="col-lg-7">
                            <div className="card shadow-lg">
                                <div className="card-body">
                                    <h5 className='fw-bold mb-3'>Delivery address</h5>
                                    <input
                                    type='text'
                                    name='name'
                                    placeholder='Full name'
                                    className='form-control mb-3'
                                    value={address.name}
                                    onChange={handleChange}
                                    />

                                    <input
                                    type='text'
                                    name='phone'
                                    placeholder='Phone number'
                                    className='form-control mb-3'
                                    value={address.phone}
                                    onChange={handleChange}
                                    />

                                    <input
                                    type='text'
                                    name='street'
                                    placeholder='Street address'
                                    className='form-control mb-3'
                                    value={address.street}
                                    onChange={handleChange}
                                    />

                                    <input
                                    type='text'
                                    name='city'
                                    placeholder='City'
                                    className='form-control mb-3'
                                    value={address.city}
                                    onChange={handleChange}
                                    />

                                    <input
                                    type='text'
                                    name='pincode'
                                    placeholder='Pin code'
                                    className='form-control mb-3'
                                    value={address.pincode}
                                    onChange={handleChange}
                                    />

                                </div>
                            </div>
                        </div>
                        <div className='col-lg-5'>
                             <div className="card shadow-lg">
                                  <div className="card-body">
                                    <h5 className='fw-bold mb-3'>Order summary</h5>
                                    {cart.map((item)=>(<div
                                    key={item.id}
                                    className='d-flex justify-content-between mb-2'
                                    >
                                    <span>
                                        {item.title} x {item.qty}
                                    </span>
                                    <span>
                                      ₹ {item.price * item.qty}
                                    </span>

                                    </div>))}
                                    <hr/>
                                    <h5 className='fw-bold'>
                                        Total: ₹{total}
                                    </h5>

                                    <button className='btn btn-dark w-100 mt-3' onClick={placeholder}>Place order</button>
                                  </div>
                             </div>
                        </div>
                    </div>
                 </div>
        </section>
    )
}