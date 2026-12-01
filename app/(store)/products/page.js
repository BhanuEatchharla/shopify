import ProductCatalog from "@/components/ProductCatalog";
import Link from "next/link";
export const metadata = { title: "Shop all products | SHOPIFY" };
export default function ProductsPage() { return <div className="container"><div className="page-hero">
    <div className="breadcrumbs">
        <Link href="/">Home</Link> / Shop</div>
        <span className="eyebrow">THE FULL EDIT</span>
        <h1>Shop all products</h1><p>Explore the complete collection of everyday favorites.</p></div><ProductCatalog/></div>; }
