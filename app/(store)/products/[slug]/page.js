"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { useState } from "react";
import { Heart, ShoppingBag, Truck, RotateCcw, ShieldCheck, Star } from "lucide-react";
import { toast } from "sonner";
import { products } from "@/data/products";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addToCart } from "@/features/cart/cartSlice";
import { toggleWishlist } from "@/features/wishlist/wishlistSlice";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug);
  const [image, setImage] = useState(0);
  const [color, setColor] = useState(product?.colors?.[0] || "");
  const [size, setSize] = useState(product?.sizes?.[0] || "");
  const [qty, setQty] = useState(1);
  const dispatch = useAppDispatch();
  const wished = useAppSelector(s => s.wishlist.items.some(p => p.id === product?.id));
  if (!product) return <div className="container page-hero"><h1>Product not found</h1><Link href="/products">Back to shop</Link></div>;
  const add = () => { if (product.stock < 1) return toast.error("This item is currently out of stock"); if (product.sizes.length && !size) return toast.error("Please select a size"); dispatch(addToCart({ product, quantity: qty, color, size })); toast.success("Added to bag"); };
  return <div className="container"><div className="page-hero"><div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/products">Products</Link> / {product.name}</div></div>
    <div className="product-detail"><div><div className="gallery-main"><Image src={product.images[image] || product.image} alt={product.name} fill priority sizes="(max-width: 800px) 100vw, 50vw"/></div><div className="gallery-thumbs">{product.images.map((src,i)=><button key={src} className={`gallery-thumb ${image===i?"active":""}`} onClick={()=>setImage(i)}><Image src={src} alt={`${product.name} view ${i+1}`} fill sizes="75px"/></button>)}</div></div>
      <div className="detail-copy"><span className="eyebrow">{product.brand} · {product.category}</span><h1>{product.name}</h1><div className="rating"><Star size={15} fill="currentColor"/><b>{product.rating}</b><span>{product.reviews} reviews</span></div><div className="price-row"><strong>${product.price.toFixed(2)}</strong><del>${product.originalPrice.toFixed(2)}</del><span className="status-pill green">{Math.round((1-product.price/product.originalPrice)*100)}% off</span></div><p className="detail-description">{product.description}</p>
        {product.colors.length>0 && <><span className="variant-label">Color: {color}</span><div className="variant-options">{product.colors.map(c=><button key={c} className={`variant-option ${color===c?"selected":""}`} onClick={()=>setColor(c)}>{c}</button>)}</div></>}
        {product.sizes.length>0 && <><span className="variant-label">Size: {size || "Select a size"}</span><div className="variant-options">{product.sizes.map(s=><button key={s} className={`variant-option ${size===s?"selected":""}`} onClick={()=>setSize(s)}>{s}</button>)}</div></>}
        <span className="variant-label">Quantity</span><div className="quantity-control"><button onClick={()=>setQty(q=>Math.max(1,q-1))}>−</button><span>{qty}</span><button onClick={()=>setQty(q=>Math.min(product.stock,q+1))} disabled={qty>=product.stock}>+</button></div>
        <div className="detail-actions"><button className="btn btn-primary" onClick={add} disabled={product.stock<1}><ShoppingBag size={16}/>{product.stock<1?"Out of stock":"Add to bag"}</button><button className="btn btn-outline" onClick={()=>{dispatch(toggleWishlist(product));toast.success(wished?"Removed from wishlist":"Saved to wishlist")}}><Heart size={16} fill={wished?"currentColor":"none"}/></button></div>
        <div className="detail-meta"><div><Truck size={17}/> Complimentary shipping on orders over $75</div><div><RotateCcw size={17}/> 30-day returns on eligible items</div><div><ShieldCheck size={17}/> Secure demo checkout</div></div>
        <div className="spec-list"><b>Product details</b>{Object.entries(product.specs).map(([k,v])=><div className="spec-row" key={k}><span>{k}</span><b>{v}</b></div>)}<div className="spec-row"><span>Availability</span><b>{product.stock>0?`${product.stock} in stock`:"Out of stock"}</b></div></div>
      </div></div>
    <section className="section"><SectionHeading title="You may also like" href="/products"/><div className="product-grid">{products.filter(p=>p.id!==product.id).slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
  </div>;
}
