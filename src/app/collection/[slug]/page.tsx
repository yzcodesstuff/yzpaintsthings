import Link from "next/link";
import { notFound } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase-server";
import { templates } from "@/lib/templates";

export default async function CollectionPage({ params }: { params: { slug: string } }) {
  let collection: any, miniatures: any[] = [];
  try {
    const supabase = await createServerSupabase();
    const result = await supabase.from("collections").select("*").eq("slug", params.slug).eq("published", true).single();
    collection = result.data;
    if (collection) {
      const m = await supabase.from("miniatures").select("*").eq("collection_id", collection.id).order("sort_order");
      miniatures = m.data || [];
    }
  } catch {}
  if (!collection) notFound();
  const theme = templates[collection.template as keyof typeof templates] || templates.dark;
  return <main className="shell" style={{background:theme.background,color:theme.text,minHeight:"100vh",maxWidth:"none",padding:"28px max(24px,calc((100vw - 1180px)/2)"}}>
    <header className="nav" style={{borderColor:theme.muted}}><Link className="brand" href="/">THE MINIATURE ARCHIVE</Link><Link href="/">All collections ↗</Link></header>
    <section className="hero"><div className="eyebrow">{collection.status || "Collection"}</div><h1>{collection.title}</h1><p>{collection.description}</p></section>
    {collection.cover_url && <img src={collection.cover_url} alt="" style={{width:"100%",maxHeight:460,objectFit:"cover",borderRadius:12,marginBottom:36}}/>}
    <div className="sectionhead"><h2>Miniatures</h2><span className="muted">{miniatures.length} models</span></div>
    <div className="grid">{miniatures.map(m=><Link href={`/miniature/${m.id}`} className="card" key={m.id} style={{background:theme.surface,borderColor:theme.muted}}>
      <img className="cover" src={m.cover_url || "/placeholder.svg"} alt={m.name}/><div className="cardbody"><span className="pill">{m.status || "Painted"}</span><h2 style={{fontSize:22,marginTop:10}}>{m.name}</h2><p className="muted">{m.description}</p></div>
    </Link>)}</div>
    {!miniatures.length && <div className="empty">Miniatures will appear here as they are added.</div>}
  </main>;
}
