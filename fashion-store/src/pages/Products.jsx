import React, { useState, useMemo } from 'react'
import ProductCard from '../components/ProductCard'


export default function Products({ products, addToCart }) {
const [search, setSearch] = useState('')
const [category, setCategory] = useState('All')
const [maxPrice, setMaxPrice] = useState(5000)


const categories = useMemo(() => ['All', ...Array.from(new Set(products.map(p => p.category)))], [products])


const filtered = products.filter(p => {
const matchesCategory = category === 'All' || p.category === category
const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase())
const matchesPrice = p.price <= maxPrice
return matchesCategory && matchesSearch && matchesPrice
})


return (
<div className="products-page container">
<aside className="filters">
<h3>Filters</h3>
<label>Search
<input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products" />
</label>


<label>Category
<select value={category} onChange={e => setCategory(e.target.value)}>
{categories.map(c => <option key={c} value={c}>{c}</option>)}
</select>
</label>


<label>Max Price: ₹{maxPrice}
<input type="range" min="200" max="5000" step="100" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
</label>
</aside>


<section className="product-grid">
{filtered.length === 0 && <p>No products found.</p>}
{filtered.map(p => (
<ProductCard key={p.id} product={p} onAdd={addToCart} />
))}
</section>
</div>
)
}
