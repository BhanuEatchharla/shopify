"use client";
import Link from "next/link";
import { useState } from "react";
import { products as seed } from "@/data/products";
export default function AdminProducts(){const [items,setItems]=useState(seed);return <div className="panel" style={{padding:20}}><div className="admin-top"><h2>Products</h2><Link className="btn btn-primary" href="/admin/products/add">Add product</Link></div><div className="table-wrap"><table className="data-table"><thead><tr><th>Product</th><th>Brand</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead><tbody>{items.map(p=><tr key={p.id}><td>{p.name}</td><td>{p.brand}</td><td>${p.price}</td><td>{p.stock}</td><td><button className="text-link" onClick={()=>setItems(v=>v.filter(x=>x.id!==p.id))}>Delete (local)</button></td></tr>)}</tbody></table></div><p className="muted" style={{fontSize:10}}>Product changes on this demo screen are local to this page and reset on refresh.</p></div>}
