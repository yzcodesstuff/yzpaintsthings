import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase-server";

export default async function Home() {
  let collections: any[] = [];
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase.from("collections").select("*").eq("published", true).order("created_at", { ascending: false });
    collections = data || [];
  } catch {}
  return <main className="shell">
    <header className="nav"><Link className="brand" href="/">THE MINIATURE ARCHIVE</Link><nav className="navlinks"><Link href="/">Gallery</Link><Link href="/admin">Admin</Link></nav></header>
    <section className="hero"><div className="eyebrow">A personal painting collection</div><h1>Small worlds,<br/>carefully brought to life.</h1><p>A growing archive of painted tabletop miniatures. Explore each board game collection, discover individual models and see the details up close.</p></section>
    <div className="sectionhead"><div><div className="eyebrow">The archive</div><h2>Collections</h2></div><span className="muted">{collections.length} published</span></div>
    {collections.length ? <div className="grid">{collections.map(c=><Link className="card" href={`/collection/${c.slug}`} key={c.id}>
      <img className="cover" src={c.cover_url || "/placeholder.svg"} alt={c.title}/>
      <div className="cardbody"><span className="pill">{c.status || "Collection"}</span><h2 style={{fontSize:24,marginTop:12}}>{c.title}</h2><p className="muted">{c.description}</p></div>
    </Link>)}</div> : <div className="empty"><h2>Your gallery starts here.</h2><p>Sign in to the admin area to create your first collection and upload your photographs.</p><Link className="btn" href="/admin">Open admin dashboard</Link></div>}
    <footer className="muted" style={{borderTop:"1px solid #393631",marginTop:70,paddingTop:20}}>The Miniature Archive · A personal miniature painting portfolio</footer>
  </main>;
}
