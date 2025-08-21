import React from 'react'
import "./ProductCard.css";


export default function ProductCard({ product, onAdd }) {
return (
<div className="card">
<img src={product.img} alt={product.title} />
<div className="card-body">
<h3>{product.title}</h3>
<p className="price">₹{product.price}</p>
<button className="btn" onClick={() => onAdd(product)}>Add to cart</button>
</div>
</div>
)
}