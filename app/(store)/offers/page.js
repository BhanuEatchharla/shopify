"use client";
import { coupons } from "@/data/coupons";
import { useAppDispatch } from "@/hooks/redux";
import { applyCoupon } from "@/features/cart/cartSlice";
import { toast } from "sonner";
export default function OffersPage(){const dispatch=useAppDispatch();return <div className="container"><div className="page-hero"><span className="eyebrow">A LITTLE EXTRA</span><h1>Offers & promotions</h1><p>Good finds, with a little something off.</p></div><div className="offer-grid">{coupons.map(c=><article className="offer-card" key={c.code}><span className="eyebrow">LIMITED-TIME OFFER</span><strong>{c.discountType==="percent"?`${c.value}% OFF`:c.discountType==="fixed"?`$${c.value} OFF`:"FREE SHIPPING"}</strong><p>{c.description}</p><code>{c.code}</code><small className="muted">Minimum order: ${c.minOrder} · Expires {c.expires}</small><button className="btn btn-primary full" style={{marginTop:15}} onClick={()=>{dispatch(applyCoupon(c));toast.success(`${c.code} saved. Apply it in your bag.`)}}>Save offer</button></article>)}</div></div>}
