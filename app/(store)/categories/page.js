import CategoryTile from "@/components/CategoryTile";
import { categories } from "@/data/categories";
export default function CategoriesPage(){return <div className="container"><div className="page-hero"><span className="eyebrow">BROWSE YOUR WAY</span><h1>All categories</h1><p>Find the right thing, right where you expect it.</p></div><div className="category-grid">{categories.map(c=><CategoryTile key={c.slug} category={c}/>)}</div></div>}
