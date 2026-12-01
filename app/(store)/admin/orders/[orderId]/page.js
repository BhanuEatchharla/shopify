"use client";
import { useParams } from "next/navigation";
import { useAppSelector } from "@/hooks/redux";
export default function AdminOrderDetail(){const {orderId}=useParams();const order=useAppSelector(s=>s.orders.items.find(o=>o.id===orderId));return <div className="panel" style={{padding:20}}><h2>Order details</h2>{order?<><p>{order.id} · {order.customer} · ${order.total.toFixed(2)}</p><p>{order.address}</p>{order.items.map((i,n)=><div key={n} className="summary-line"><span>{i.name} × {i.quantity}</span><b>${i.price*i.quantity}</b></div>)}</>:"Order not found"}</div>}
