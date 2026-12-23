 "use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function AdminPage() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [user,setUser]=useState<any>(null); const [collections,setCollections]=useState<any[]>([]);
  const [busy,setBusy]=useState(false); const [error,setError]=useState("");
  const router=useRouter(); const supabase=createClient();
  async function refresh(){const {data:{user}}=await supabase.auth.getUser();setUser(user);if(user){const {data}=await supabase.from("collections").select("*").order("created_at",{ascending:false});setCollections(data||[]);}}
  useEffect(()=>{refresh()},[]);
  async function login(e:any){e.preventDefault();setBusy(true);setError("");const {error}=await supabase.auth.signInWithPassword({email,password});if(error)setError(error.message);else await refresh();setBusy(false);}
  async function logout(){await supabase.auth.signOut();setUser(null);setCollections([]);router.refresh();}
  return <main className="shell"><header className="nav"><Link className="brand" href="/">THE MINIATURE ARCHIVE</Link><Link href="/">View public site ↗</Link></header>
    {!user ? <div style={{maxWidth:420,margin:"70px auto"}}><div className="eyebrow">Private area</div><h1 style={{fontSize:42}}>Admin sign in</h1><p>Sign in to manage your miniature collections.</p><form className="form" onSubmit={login}><label className="field">Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label className="field">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>{error&&<p style={{color:"#e99"}}>{error}</p>}<button className="btn" disabled={busy}>{busy?"Signing in…":"Sign in"}</button></form><p className="muted">Create your admin account through your Supabase project's Authentication panel.</p></div>
    : <><div className="row"><div><div className="eyebrow">Workspace</div><h1 style={{fontSize:44}}>Your collections</h1><p>Manage the exhibitions in your miniature archive.</p></div><button className="btn secondary" onClick={logout}>Sign out</button></div>
      <div className="actions" style={{margin:"22px 0"}}><Link className="btn" href="/admin/collections/new">+ New collection</Link></div>
      {collections.length?<div className="grid">{collections.map(c=><div className="card" key={c.id}><img className="cover" src={c.cover_url||"/placeholder.svg"}/><div className="cardbody"><span className="pill">{c.published?"Published":"Draft"}</span><h2 style={{fontSize:23}}>{c.title}</h2><p className="muted">{c.description}</p><div className="actions"><Link className="btn secondary" href={`/admin/collections/${c.id}`}>Edit collection</Link>{c.published&&<Link className="btn secondary" href={`/collection/${c.slug}`}>View</Link>}</div></div></div>)}</div>:<div className="empty"><h2>No collections yet</h2><p>Create your first game collection.</p></div>}
    </>}
  </main>;
}
