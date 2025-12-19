import {Link , NavLink} from 'react-router-dom';
import {FiShoppingCart,FiHeart} from 'react-icons/fi';
import {useCart} from '../context/cartContext.jsx';

export default function Navbar({search,setSearch}){
    const {cart} = useCart();
    const cartCount = cart.reduce((total,item)=>total+item.qty,0);
    return(
        <nav className='navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top'>
            <div className="container">
                <Link to='/' className='navbar-brand fw-bold fs-4 logo'>
                Estores
                </Link>
                <button
                className='navbar-toggler'
                type='button'
                data-bs-toggle='collapse'
                data-bs-target='#navbarNav'
                aria-controls='navbarNav'
                aria-expanded='false'
                aria-label='Toggle navigation'
                >
                <span className='navbar-toggler-icon'></span>
                </button>
                 <div className='collapse navbar-collapse' id='navbarNav'>
                    <ul className='navbar-nav me-auto mb-2 mb-lg-0'>
                        <li className='nav-item'>
                        <NavLink className='nav-link' to='/men'>
                              Men
                        </NavLink>
                        </li>
                        <li className='nav-item'>
                        <NavLink className='nav-link' to='/women'>
                              Women
                        </NavLink>
                        </li>
                        <li className='nav-item'>
                        <NavLink className='nav-link' to='/kids'>
                              Kids
                        </NavLink>
                        </li>
                        <li className='nav-item'>
                        <NavLink className='nav-link' to='/accessories'>
                              Accessories
                        </NavLink>
                        </li>
                    </ul>
                    <form className='d-flex me-3 my-2 my-lg-0 w-100 w-lg-0' onSubmit={(e)=>e.preventDefault()}>
                        <input className='form-control me-2'
                               type='search'
                               placeholder='Search...'
                               onChange={(e)=>setSearch(e.target.value)}
                               
                        />
                        <button className='btn btn-outline-primary' type='submit'>
                         Search
                        </button>
                    </form>
                    <div className='d-flex align-items-center gap-3 mt-3 mt-lg-0'>
                        <Link to='/wishlist' className='text-dark me-3 fs-5 icon'>
                        <FiHeart/>
                        </Link>
                        <Link to='/cart' className='text-dark fs-5 icon position-relative'><FiShoppingCart/>
                        {cartCount>0 && (<span className='position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark px-2 py-1 small'>{cartCount}</span>)}
                        </Link>

                    </div>

                </div>
            </div>

        </nav>
    )
}