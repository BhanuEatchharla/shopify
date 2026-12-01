"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addToCart } from "@/features/cart/cartSlice";
import { toggleWishlist } from "@/features/wishlist/wishlistSlice";
import { addNotification } from "@/features/notifications/notificationSlice";
import { toast } from "sonner";

export default function ProductCard({ product }) {
  const dispatch = useAppDispatch();
  const wished = useAppSelector((s) => s.wishlist.items.some((p) => p.id === product.id));
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const add = () => { dispatch(addToCart({ product })); dispatch(addNotification(`${product.name} added to your cart`, "success")); toast.success("Added to bag"); };
  return <article className="product-card">
    <div className="product-image-wrap"><Link href={`/products/${product.slug}`}><Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="product-image"/></Link>
      {product.badge && <span className="product-badge">{product.badge}</span>}
      {discount > 0 && <span className="discount-badge">-{discount}%</span>}
      <button className={`wishlist-float ${wished ? "is-wished" : ""}`} aria-label="Toggle wishlist" onClick={() => { dispatch(toggleWishlist(product)); toast.success(wished ? "Removed from wishlist" : "Saved to wishlist"); }}><Heart size={17} fill={wished ? "currentColor" : "none"}/></button>
      <button className="quick-view" onClick={() => window.location.href = `/products/${product.slug}`}><Eye size={15}/> Quick view</button>
    </div>
    <div className="product-info"><div className="product-brand">{product.brand}</div><Link href={`/products/${product.slug}`} className="product-name">{product.name}</Link>
      <div className="rating"><Star size={13} fill="currentColor"/><b>{product.rating}</b><span>({product.reviews})</span></div>
      <div className="price-row"><strong>${product.price.toFixed(2)}</strong><del>${product.originalPrice.toFixed(2)}</del></div>
      <button className="add-button" disabled={product.stock < 1} onClick={add}><ShoppingBag size={15}/>{product.stock < 1 ? "Out of stock" : "Add to bag"}</button>
    </div>
  </article>;
}
