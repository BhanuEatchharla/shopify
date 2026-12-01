import Link from "next/link";
export default function SectionHeading({ eyebrow, title, description, href, linkLabel = "View all" }) {
  return <div className="section-heading"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div>{href && <Link className="text-link" href={href}>{linkLabel} →</Link>}</div>;
}
