"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links=[["Overview","/admin"],["Products","/admin/products"],["Add product","/admin/products/add"],["Orders","/admin/orders"],["Customers","/admin/customers"],["Categories","/admin/categories"],["Inventory","/admin/inventory"]];
export default function AdminShell({children}){const path=usePathname();return <div className="container"><div className="page-hero"><span className="eyebrow">SHOPIFY CONTROL CENTER</span><h1>Admin dashboard</h1><p>Manage the demo storefront, catalog and orders.</p></div><div className="admin-layout"><aside className="side-nav">{links.map(([label,href])=><Link href={href} className={path===href?"active":""} key={href}>{label}</Link>)}</aside><section>{children}</section></div></div>}
