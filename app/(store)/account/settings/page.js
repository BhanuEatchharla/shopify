"use client";
import { useState } from "react";
import { toast } from "sonner";
export default function SettingsPage(){const [email,setEmail]=useState(true);const [sms,setSms]=useState(false);return <div className="panel" style={{padding:22}}><h2 style={{font:"700 18px Manrope"}}>Account settings</h2><p className="muted">Manage your demo notification preferences.</p><label className="radio-card"><input type="checkbox" checked={email} onChange={e=>setEmail(e.target.checked)}/> Email order updates</label><label className="radio-card"><input type="checkbox" checked={sms} onChange={e=>setSms(e.target.checked)}/> SMS promotions (demo)</label><button className="btn btn-primary" onClick={()=>toast.success("Preferences saved for this session")}>Save preferences</button></div>}
