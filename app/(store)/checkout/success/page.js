"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { useAppSelector } from "@/hooks/redux";
export default function CheckoutSuccess(){const params=useSearchParams();const id=params.get("order");const order=useAppSelector(s=>s.orders.items.find(o=>o.id===id));return <div className="container"><div className="success-panel"><div className="success-icon"><Check size={28}/></div><span className="eyebrow">ORDER CONFIRMED</span><h1>Thank you for your order.</h1><p>Your demo order has been created successfully.</p><p><b>Order ID: {id||"Unavailable"}</b></p>{order&&<p>Order total: <b>${order.total.toFixed(2)}</b></p>}<div style={{display:"flex",justifyContent:"center",gap:10,marginTop:25}}><Link href="/account/orders" className="btn btn-primary">View order</Link><Link href="/products" className="btn btn-outline">Continue shopping</Link></div></div></div>}
