import Image from "next/image";
import Link from "next/link";
export default function CategoryTile({ category }) {
  return <Link className="category-tile" href={`/categories/${category.slug}`}><Image src={category.image} alt={category.name} fill sizes="(max-width: 640px) 50vw, 25vw"/><span className="category-overlay"/><span className="category-copy"><b>{category.name}</b><small>Explore collection ↗</small></span></Link>;
}
