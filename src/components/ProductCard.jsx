import { Link } from "react-router-dom"


export default function ProductCard({ product }) {
  return (
    <div key={product.id} className="product-card">
                <img src={product.image} alt={product.product_name} className="product-image" />
                <h3 className="product-name">{product.product_name}</h3>
                <p className="product-description">{product.description}</p>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button className="btn btn-primary">Add to Cart</button>
    </div>
  )
}