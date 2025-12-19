import {Link} from 'react-router-dom';

export default function Hero(){
    return(
         <section className='hero-section bg-light py-5'>
          <div className="container">
            <div className="row align-items-center">
                 <div className='col-lg-6 text-center text-lg-start mb-4 mb-lg-0'>
                    <h1 className='fw-bold display-5'>
                    Discover top <span className='text-primary'>styles.</span>
                    </h1>
                    <p className='text-muted my-4'>
                        Explore the latest trends in men, women, and kids fashion.
                        Quality clothing designed for comfort and style.
                    </p>
                    <Link to='/products' className='btn btn-primary shopbtn'>Shop now</Link>
                    
                 </div>
                 <div className='col-lg-6 text-center'>
                    <Link to='/women'>
                      <img src='/Fashion.jpg'
                           alt='Fashion'
                           className='img-fluid rounded shadow-lg thumbnail'
                      />
                    </Link>
                 </div>
            </div>
          </div>
         </section>

    )
}