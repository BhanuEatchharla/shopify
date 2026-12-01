"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Search, ShoppingBag, Heart, UserRound, Menu, X, ChevronDown, LogOut, LayoutDashboard } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { selectCartCount } from "@/features/cart/cartSlice";
import { logout } from "@/features/auth/authSlice";
import { setMobileMenu } from "@/features/ui/uiSlice";

const nav = [["Shop", "/products"], ["Categories", "/categories"], ["Offers", "/offers"]];
export function Header() {
  const count = useAppSelector(selectCartCount);
  const wishCount = useAppSelector((s) => s.wishlist.items.length);
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const submit = (e) => { e.preventDefault(); if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`); };
  return <>
    <div className="announcement">A little something extra — enjoy 10% off with WELCOME10</div>
    <header className="site-header">
      <div className="header-inner">
        <button className="icon-button mobile-only" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <Link href="/" className="logo"><span className="logo-mark">s</span> shopify<span className="logo-dot">.</span></Link>
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} className={pathname === href ? "active" : ""}>{label}</Link>)}
          <div className="nav-dropdown"><button onClick={() => setMenuOpen(!menuOpen)}>Explore <ChevronDown size={14}/></button><div className="mega-menu">
            <div><b>Shop by department</b><Link href="/categories/electronics">Electronics</Link><Link href="/categories/fashion">Fashion</Link><Link href="/categories/shoes">Shoes</Link></div>
            <div><b>Discover</b><Link href="/products?sort=newest">New arrivals</Link><Link href="/products?sort=popular">Trending now</Link><Link href="/offers">Special offers</Link></div>
          </div></div>
        </nav>
        <form className="header-search" onSubmit={submit}><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, brands..." aria-label="Search products"/><kbd>↵</kbd></form>
        <div className="header-actions">
          <Link href="/wishlist" className="action-link" aria-label="Wishlist"><Heart/><span className="count">{wishCount}</span></Link>
          <Link href="/cart" className="action-link" aria-label="Shopping cart"><ShoppingBag/><span className="count">{count}</span></Link>
          <div className="profile-wrap"><button className="action-link" aria-label="Account menu" onClick={() => setProfileOpen(!profileOpen)}><UserRound/></button>{profileOpen && <div className="profile-menu">
            {user ? <><p className="profile-name">{user.name}</p><Link href={user.role === "admin" ? "/admin" : "/account"}><LayoutDashboard size={15}/> {user.role === "admin" ? "Admin dashboard" : "My account"}</Link><button onClick={() => { dispatch(logout()); setProfileOpen(false); router.push("/"); }}><LogOut size={15}/> Sign out</button></> : <><Link href="/login">Sign in</Link><Link href="/register">Create account</Link></>}
          </div>}</div>
        </div>
      </div>
    </header>
  </>;
}
export function Footer() {
  return <footer className="footer"><div className="footer-grid"><div><Link href="/" className="logo footer-logo"><span className="logo-mark">s</span> shopify<span className="logo-dot">.</span></Link><p>Good finds. Great everyday living.</p><p className="muted">A considered edit of products for the way you live, work and move.</p></div><div><b>Explore</b><Link href="/products">All products</Link><Link href="/categories">Categories</Link><Link href="/offers">Offers</Link></div><div><b>Customer care</b><Link href="/account/orders">Track an order</Link><Link href="/account/addresses">Addresses</Link><Link href="/account/settings">Help & settings</Link></div><div><b>Stay in the loop</b><Newsletter/></div></div><div className="footer-bottom"><span>© 2026 Shopify Demo. All rights reserved.</span><span>Privacy · Terms · Accessibility</span></div></footer>;
}
function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return <form className="newsletter" onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) setDone(true); }}><input type="email" required placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)}/><button className="btn btn-dark">{done ? "Subscribed" : "Subscribe"}</button></form>;
}
