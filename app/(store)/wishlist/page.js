"use client";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useAppSelector } from "@/hooks/redux";
export default function WishlistPage(){const items=useAppSelector(s=>s.wishlist.items);return <div className="container"><div className="page-hero"><span className="eyebrow">SAVED FOR LATER</span><h1>Your wishlist</h1><p>{items.length} saved items</p></div>{items.length?<div className="product-grid">{items.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="cart-empty"><h2>Your wishlist is waiting for inspiration.</h2><p>Save products you love and find them here anytime.</p><Link className="btn btn-primary" href="/products">Explore products</Link></div>}</div>}
