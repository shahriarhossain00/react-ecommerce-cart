import ProductCard from "./ProductCard";
import "../CSS/ProductGrid.css"

export default function ProductGrid({products}){  //taking producct array by props
    return(
        <div className="product-grid">
            {products.map((product)=>(
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    )
}