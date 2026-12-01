"use client";
import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function ProductCatalog({ initialCategory = "" }) {
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState("All");
  const [rating, setRating] = useState("0");
  const [availability, setAvailability] = useState("all");
  const [discountOnly, setDiscountOnly] = useState(false);
  const [sort, setSort] = useState("popular");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [view, setView] = useState("grid");
  const [mobileFilters, setMobileFilters] = useState(false);
  const brands = [...new Set(products.map((p) => p.brand))];
  const filtered = useMemo(() => {
    let result = products.filter((p) =>
      (!category || p.category.toLowerCase() === category.toLowerCase() || p.subcategory.toLowerCase() === category.toLowerCase()) &&
      (brand === "All" || p.brand === brand) && p.rating >= Number(rating) && p.price <= maxPrice &&
      (availability === "all" || (availability === "in" ? p.stock > 0 : p.stock === 0)) &&
      (!discountOnly || p.originalPrice > p.price)
    );
    if (sort === "price-asc") result.sort((a,b) => a.price-b.price);
    if (sort === "price-desc") result.sort((a,b) => b.price-a.price);
    if (sort === "newest") result.sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt));
    if (sort === "rated") result.sort((a,b) => b.rating-a.rating);
    if (sort === "popular") result.sort((a,b) => b.reviews-a.reviews);
    return result;
  }, [category, brand, rating, availability, discountOnly, sort, maxPrice]);
  const clear = () => { setCategory(""); setBrand("All"); setRating("0"); setAvailability("all"); setDiscountOnly(false); setMaxPrice(1000); };
  const filters = <div className="filter-stack">
    <div className="filter-title"><b>Filters</b><button onClick={clear}>Clear all</button></div>
    <label className="filter-label">Category<select value={category} onChange={(e)=>setCategory(e.target.value)}><option value="">All categories</option>{[...new Set(products.map(p=>p.category))].map(c=><option key={c}>{c}</option>)}</select></label>
    <label className="filter-label">Brand<select value={brand} onChange={(e)=>setBrand(e.target.value)}><option>All</option>{brands.map(b=><option key={b}>{b}</option>)}</select></label>
    <div className="filter-label">Maximum price <b>${maxPrice}</b><input type="range" min="20" max="1000" step="10" value={maxPrice} onChange={(e)=>setMaxPrice(Number(e.target.value))}/></div>
    <label className="filter-label">Customer rating<select value={rating} onChange={(e)=>setRating(e.target.value)}><option value="0">Any rating</option><option value="4">4+ stars</option><option value="4.5">4.5+ stars</option><option value="4.8">4.8+ stars</option></select></label>
    <label className="filter-label">Availability<select value={availability} onChange={(e)=>setAvailability(e.target.value)}><option value="all">All products</option><option value="in">In stock</option><option value="out">Out of stock</option></select></label>
    <label className="check-label"><input type="checkbox" checked={discountOnly} onChange={(e)=>setDiscountOnly(e.target.checked)}/> On sale only</label>
  </div>;
  return <div className="catalog-layout">
    <aside className="desktop-filters">{filters}</aside>
    {mobileFilters && <div className="filter-backdrop" onClick={()=>setMobileFilters(false)}><aside className="mobile-filter-panel" onClick={(e)=>e.stopPropagation()}><button className="close-filter" onClick={()=>setMobileFilters(false)}><X/></button>{filters}<button className="btn btn-primary full" onClick={()=>setMobileFilters(false)}>Show {filtered.length} products</button></aside></div>}
    <div className="catalog-main"><div className="catalog-toolbar"><button className="mobile-filter-trigger" onClick={()=>setMobileFilters(true)}><SlidersHorizontal size={16}/> Filters</button><span>{filtered.length} products</span><div className="toolbar-right"><button className={view==="grid"?"view-active":""} onClick={()=>setView("grid")}>Grid</button><button className={view==="list"?"view-active":""} onClick={()=>setView("list")}>List</button><select value={sort} onChange={(e)=>setSort(e.target.value)} aria-label="Sort products"><option value="popular">Popularity</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="newest">Newest first</option><option value="rated">Highest rated</option></select></div></div>
      {filtered.length ? <div className={`product-grid ${view==="list"?"list-view":""}`}>{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><h3>No products match these filters</h3><p>Try adjusting your filters to discover more products.</p><button className="btn btn-primary" onClick={clear}>Clear filters</button></div>}
    </div>
  </div>;
}
