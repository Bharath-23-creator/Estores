import {Link} from 'react-router-dom';

export default function Categories(){
    return(
        <section className='categories-section py-5'>
                 <div className="container">
                    <div className='text-center mb-5'>
                     <h1 className='fw-bold'>Shop by category</h1>
                     <p className='text-muted'>Find the best collections curated just for you</p>
                    </div>
                    <div className="row g-4">
                       <div className="col-md-4">
                        <div className="category-card">
                            <img
                            src='/Men.jpg'
                            alt='Men'
                            className='img-fluid rounded'
                            />
                         <div className="category-content">
                            <h4>Men</h4>
                            <Link to='/men' className='btn btn-outline-light btn-sm'>Shop now</Link>
                        </div>
                        </div>
                       
                       </div>
                       <div className="col-md-4">
                        <div className="category-card">
                            <img
                            src='/Women.jpg'
                            alt='Women'
                            className='img-fluid rounded'
                            />
                         <div className="category-content">
                            <h4>Women</h4>
                            <Link to='/women' className='btn btn-outline-light btn-sm'>Shop now</Link>
                        </div>
                        </div>
                       
                       </div>
                       <div className="col-md-4">
                        <div className="category-card">
                            <img
                            src='/Kids.jpg'
                            alt='Kids'
                            className='img-fluid rounded'
                            />
                         <div className="category-content">
                            <h4>Kids</h4>
                            <Link to='/kids' className='btn btn-outline-light btn-sm'>Shop now</Link>
                        </div>
                        </div>
                       
                       </div>
                    </div>

                 </div>
        </section>
    )
}