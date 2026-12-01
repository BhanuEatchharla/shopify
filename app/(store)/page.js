"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import CategoryTile from "@/components/CategoryTile";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

const slides = [
  { eyebrow: "THE EVERYDAY EDIT", title: "A better kind of everyday.", text: "Discover considered essentials, thoughtful design and little upgrades that make a difference.", cta: "Shop the collection", href: "/products", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200" },
  { eyebrow: "TECH THAT FITS YOUR LIFE", title: "Good things, well connected.", text: "Explore smart devices and useful tech picked for the way you work, play and unwind.", cta: "Explore electronics", href: "/categories/electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200" },
  { eyebrow: "FRESH FINDS", title: "Your next favorite is here.", text: "Meet new arrivals across style, home and everything in between.", cta: "See new arrivals", href: "/products?sort=newest", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200" }
];
export default function HomePage() {
  const [slide, setSlide] = useState(0);
  useEffect(() => { const timer = setInterval(() => setSlide((s) => (s + 1) % slides.length), 6500); return () => clearInterval(timer); }, []);
  const featured = products.filter(p => p.featured).slice(0, 8);
  const trending = products.filter(p => p.trending).slice(0, 4);
  return <>
    <section className="hero"><div className="hero-panel"><div className="hero-copy"><span className="eyebrow">{slides[slide].eyebrow}</span><h1>{slides[slide].title}</h1><p>{slides[slide].text}</p><Link href={slides[slide].href} className="btn btn-primary">{slides[slide].cta}<ArrowRight size={16}/></Link><div className="hero-controls">{slides.map((s,i)=><button key={s.eyebrow} className={`hero-dot ${slide===i?"active":""}`} aria-label={`Show slide ${i+1}`} onClick={()=>setSlide(i)}/>)}</div></div><div className="hero-art"><Image src={slides[slide].image} alt="Shop the latest collection" fill priority sizes="(max-width: 800px) 100vw, 50vw"/></div></div></section>
    <div className="container"><div className="trust-strip">{[[Truck,"Free shipping","On orders over $75"],[ShieldCheck,"Secure checkout","Protected demo experience"],[RotateCcw,"Easy returns","30-day return window"],[Headphones,"Here to help","Friendly customer support"]].map(([Icon,title,sub])=><div className="trust-item" key={title}><Icon size={21}/><div><b>{title}</b><small>{sub}</small></div></div>)}</div>
      <section className="section"><SectionHeading eyebrow="FIND YOUR FIT" title="Shop by category" description="A thoughtful edit across the things you use every day." href="/categories"/><div className="category-grid">{categories.slice(0,4).map(c=><CategoryTile key={c.slug} category={c}/>)}</div></section>
      <section className="section"><SectionHeading eyebrow="CURATED FOR YOU" title="Featured favorites" description="Well-loved essentials worth a closer look." href="/products"/><div className="product-grid">{featured.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
      <div className="promo-band"><div><span className="eyebrow">A LITTLE WELCOME GIFT</span><h2>Make room for something good.</h2><p>Take 10% off your first order with code WELCOME10.</p></div><Link href="/offers" className="btn btn-primary">Explore offers <ArrowRight size={15}/></Link></div>
      <section className="section"><SectionHeading eyebrow="WHAT'S GETTING ATTENTION" title="Trending right now" description="The products customers are coming back for." href="/products?sort=popular"/><div className="product-grid">{trending.map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
      <section className="section"><SectionHeading eyebrow="KIND WORDS" title="Good things, said simply" description="A few notes from our happy shoppers."/><div className="testimonial-grid">{[["“The experience felt easy from browsing to checkout. Great product selection.”","Jamie R."],["“Exactly what I was looking for. The product details made choosing simple.”","Taylor M."],["“Clean design, quick checkout and a lovely range of everyday essentials.”","Morgan K."]].map(([quote,name])=><div className="testimonial" key={name}><div className="testimonial-stars">★★★★★</div><p>{quote}</p><b>{name}</b></div>)}</div></section>
    </div>
  </>;
}
