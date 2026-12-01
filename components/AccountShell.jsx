"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, UserRound, Package, MapPin, Settings, Heart, LogOut } from "lucide-react";
import { useAppDispatch,useAppSelector } from "@/hooks/redux";
import { logout } from "@/features/auth/authSlice";
import { useRouter } from "next/navigation";
const links=[["Overview","/account",LayoutDashboard],["Profile","/account/profile",UserRound],["Orders","/account/orders",Package],["Addresses","/account/addresses",MapPin],["Wishlist","/wishlist",Heart],["Settings","/account/settings",Settings]];
export default function AccountShell({children}){const path=usePathname();const user=useAppSelector(s=>s.auth.user);const dispatch=useAppDispatch();const router=useRouter();return <div className="container"><div className="page-hero"><span className="eyebrow">YOUR SPACE</span><h1>My account</h1><p>Welcome{user?.name?`, ${user.name}`:""} — manage your shopping experience.</p></div><div className="account-layout"><aside className="side-nav">{links.map(([label,href,Icon])=><Link className={path===href?"active":""} href={href} key={href}><Icon size={15}/>{label}</Link>)}<button onClick={()=>{dispatch(logout());router.push("/login")}}><LogOut size={15}/>Sign out</button></aside><section>{children}</section></div></div>}
