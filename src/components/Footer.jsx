import { useState } from 'react';
import {FiInstagram,FiTwitter,FiFacebook} from 'react-icons/fi';
import {toast} from 'react-toastify';

export default function Footer(){
   const [email,setEmail] = useState('');

   const handleJoin = ()=>{
    if(!email){
        toast.error('Please enter email first !')
        return;
    }
    toast.success('Thanks for joining have a greatday !!😊')
    setEmail('');
   }

    return(
       <footer className='footer mt-5 pt-5'>
         <div className="container">
            <div className="row gy-4">
              <div className='col-md-4'>
               <h4 className='fw-bold'>Estores</h4>
               <p className='text-muted mt-2'>
                Best styles for everyday comfort.  
                Thoughtfully designed, just for you.
               </p>
              </div>
              <div className='col-md-2'>
              <h6 className='fw-semibold'>Shop</h6>
              <ul className='list-unstyled'>
                <li><a href='/men'>Men</a></li>
                <li><a href='/women'>Women</a></li>
                <li><a href='/kids'>Kids</a></li>
                <li><a href='/accessories'>Accessories</a></li>
              </ul>
              </div>
          
              <div className='col-md-4'>
               <h6 className='fw-semibold'>Stay connected</h6>
               <p className='text-muted small'>Get updates on new collections</p>
              </div>
              <div className='d-flex gap-2'>
              <input
              className='form-control'
              placeholder='Email address'
              type='email'
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              />
              <button className='btn btn-dark' onClick={handleJoin}>Join</button>
              </div>
              <div className='d-flex gap-3 mt-3'>
              <FiInstagram/>
              <FiTwitter/>
              <FiFacebook/>
              </div>
              <hr className='my-4'/>
              <p className='text-center text-muted small mb-4'>
                © 2025 eStores. All rights reserved.
              </p>
            </div>
         </div>
       </footer>
    )
}