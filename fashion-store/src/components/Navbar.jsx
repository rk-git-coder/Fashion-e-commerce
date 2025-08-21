import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import "./Navbar.css";



export default function Navbar({ cartCount }) {
return (
<nav className="navbar">
<div className="nav-inner container">
<Link to="/" className="brand">Fashion<span>Store</span></Link>
<div className="nav-links">
<NavLink to="/" end>Home</NavLink>
<NavLink to="/products">Products</NavLink>
<NavLink to="/cart">Cart ({cartCount})</NavLink>
</div>
</div>
</nav>
)
}