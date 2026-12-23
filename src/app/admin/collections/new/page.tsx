 "use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { templates, TemplateKey } from "@/lib/templates";
import { uploadImage } from "@/lib/upload";

export default function NewCollection(){
 const [title,setTitle]=useState("");const [description,setDescription]=useState("");const [template,setTemplate]=useState<TemplateKey>("dark");const [status,setStatus]=useState("In progress");const [cover,setCover]=useState<File|null>(null);const [busy,setBusy]=useState(false);const [error,setError]=useState("");
 const supabase=createClient();const router=useRouter();
 async function save(e:any){e.preventDefault();setBusy(true);setError("");const {data:{user}}=await supabase.auth.getUser();if(!user){setError("Please sign in first.");setBusy(false);return;}
 let cover_url=null;if(cover){try{cover_url=await uploadImage(cover);}catch(err:any){setError(err.message);setBusy(false);return;}}
 const slug=title.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 const {data,error}=await supabase.from("collections").insert({owner_id:user.id,title,slug,description,template,status,cover_url,published:false}).select().single();
 if(error)setError(error.message);else router.push(`/admin/collections/${data.id}`);setBusy(false);
 }
 return <main className="shell"><header className="nav"><Link className="brand" href="/">THE MINIATURE ARCHIVE</Link><Link href="/admin">← Dashboard</Link></header><div className="eyebrow">Collection builder</div><h1 style={{fontSize:46}}>New collection</h1><p>Start an exhibition for another board game.</p>
 <form className="form" onSubmit={save}><label className="field">Game / collection name<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Mice & Mystics" required/></label><label className="field">Description<textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="A short introduction to this collection."/></label><label className="field">Painting status<select value={status} onChange={e=>setStatus(e.target.value)}><option>In progress</option><option>Completed</option><option>On hold</option></select></label>
 <div className="field">Choose a page template<div className="grid">{(Object.keys(templates) as TemplateKey[]).map(k=><button type="button" key={k} onClick={()=>setTemplate(k)} className="panel" style={{textAlign:"left",borderColor:template===k?"#c6a66b":"#393631",background:templates[k].background,color:templates[k].text}}><strong>{templates[k].name}</strong><p style={{color:templates[k].muted,fontSize:12}}>{templates[k].description}</p><div style={{height:8,background:templates[k].accent,borderRadius:8}}/></button>)}</div></div>
 <label className="field">Collection cover photograph<input type="file" accept="image/*" onChange={e=>setCover(e.target.files?.[0]||null)}/></label>
 <div className="preview" style={{background:templates[template].background,color:templates[template].text,fontFamily:templates[template].font}}><div style={{color:templates[template].accent,fontSize:11,letterSpacing:3}}>COLLECTION PREVIEW</div><h2>{title||"Your new collection"}</h2><p style={{color:templates[template].muted}}>{description||"Your collection description will appear here."}</p></div>
 {error&&<p style={{color:"#e99"}}>{error}</p>}<div className="actions"><button className="btn" disabled={busy}>{busy?"Creating…":"Create collection"}</button><Link className="btn secondary" href="/admin">Cancel</Link></div></form></main>;
}
