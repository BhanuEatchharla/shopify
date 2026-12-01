"use client";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useMemo, useState } from "react";
export default function SearchPage(){const params=useSearchParams();const initial=params.get("q")||"";const [query,setQuery]=useState(initial);const results=useMemo(()=>products.filter(p=>`${p.name} ${p.brand} ${p.category} ${p.subcategory}`.toLowerCase().includes(query.toLowerCase())),[query]);return <div className="container"><div className="page-hero"><span className="eyebrow">FIND SOMETHING GOOD</span><h1>Search</h1><div style={{maxWidth:560}}><input className="form-control" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products, brands or categories..."/></div><p>{results.length} results {query&&`for “${query}”`}</p></div>{results.length?<div className="product-grid">{results.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><h3>No results found</h3><p>Try a different product name, brand or category.</p></div>}</div>}
