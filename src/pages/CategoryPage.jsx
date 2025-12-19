import {useParams} from 'react-router-dom';
import products from '../data/Products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function CategoryPage(){
    const {category} = useParams();

    const filteredProducts = products.filter((product)=>product.category === category);

    return(
        <section className='products py-5'>
            <div className="container">
                <div className='text-center mb-5'>
                     <h2 className='fw-bold text-capitalize'>{category}</h2>
                     <p className='text-muted'>Explore our best {category} collections</p>
                </div>
                <div className='row g-4'>
                  {filteredProducts.length > 0 ? (filteredProducts.map((product)=><div className='col-sm-6 col-md-4 col-lg-3' key={product.id}>
                   <ProductCard product={product}/>

                  </div>)):(<p className='text-center'>No products found</p>)}
                </div>
            </div>

        </section>
    )
}