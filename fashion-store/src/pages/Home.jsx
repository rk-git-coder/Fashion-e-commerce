import React from 'react'
import { Link } from 'react-router-dom'


export default function Home() {
return (
<div className="home">
<section className="hero">
<h1>Trendy Styles. New Arrivals.</h1>
<p>Shop the latest collections — curated for you.</p>
<Link to="/products" className="btn primary">Shop Now</Link>
</section>


<section className="features container">
<div className="feat">Free Shipping over ₹2,000</div>
<div className="feat">30 Days Return</div>
<div className="feat">Secure Payment</div>
</section>
</div>
)
}
