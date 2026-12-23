import Link from "next/link";
import { notFound } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase-server";

export default async function MiniaturePage({ params }: { params: { id: string } }) {
  let model: any, photos: any[] = [];
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase.from("miniatures").select("*, collections(title,slug)").eq("id", params.id).single();
    model = data;
    if (model) { const p = await supabase.from("photos").select("*").eq("miniature_id", model.id).order("sort_order"); photos = p.data || []; }
  } catch {}
  if (!model) notFound();
  return <main className="shell"><header className="nav"><Link className="brand" href="/">THE MINIATURE ARCHIVE</Link><Link href={`/collection/${model.collections.slug}`}>← {model.collections.title}</Link></header>
    <div className="eyebrow">Miniature profile</div><h1>{model.name}</h1><p>{model.description}</p>
    {model.painting_notes && <div className="panel"><div className="eyebrow">Painting notes</div><p>{model.painting_notes}</p></div>}
    <div className="thumbgrid">{(photos.length ? photos : model.cover_url ? [{image_url:model.cover_url}] : []).map((p:any,i)=><img className="thumb" key={i} src={p.image_url} alt={`${model.name} view ${i+1}`} style={{gridColumn:"span 2",aspectRatio:"4/3"}}/>)}</div>
  </main>;
}
