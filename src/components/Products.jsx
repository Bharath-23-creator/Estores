import products from '../data/Products.js';
import ProductCard from './ProductCard';

export default function Products({search}) {
 

  const filteredProducts = products.filter(product=>product.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <section className="products-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Featured products</h2>
          <p className="text-muted">Handpicked styles just for you</p>
        </div>

        <div className="row g-4">
        {filteredProducts.length>0 ? (filteredProducts.map(product=>
        <div key={product.id} 
        className='col-sm-6 col-md-4 col-lg-3'>
        <ProductCard product={product}/>
        </div>)): (<p className='text-center'>No products found.</p>)}
        </div>
      </div>
    </section>
  );
}
