import ProductCard from "../components/ProductCard";
import products from "../data/products";

export default function Home() {
  return (
    <>
      <h1>Home page</h1>
      <h4>Product list will be here</h4>
      <div className="product-grid">
          {
            products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          }
      </div>
    </>
  )
}