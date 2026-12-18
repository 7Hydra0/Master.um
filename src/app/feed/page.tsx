import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Composer from "./composer";

export default async function Feed() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: posts } = await supabase
    .from("posts")
    .select("id, body, image_url, created_at, profiles(display_name, username, avatar_url)")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <main className="app-shell">
      <aside><b>MASTER<span>.UM</span></b><nav><a className="active" href="/feed">Início</a><a href="/messages">Mensagens</a><a href="/moderation">Moderação</a></nav></aside>
      <section className="timeline"><h1>Início</h1><Composer /><div className="posts">{posts?.map(post => <article key={post.id}><header><strong>{(post.profiles as any)?.display_name}</strong><small>@{(post.profiles as any)?.username}</small></header><p>{post.body}</p>{post.image_url && <img src={post.image_url} alt="" />}</article>)}</div></section>
      <aside className="trends"><h2>Em foco</h2><p>Configure tópicos e sugestões aqui.</p></aside>
      <style>{`.app-shell{min-height:100vh;display:grid;grid-template-columns:220px minmax(0,680px) 280px}.app-shell>aside{padding:1.5rem;border-right:1px solid var(--line)}aside b span{color:var(--accent)}aside nav{display:grid;margin-top:2.5rem;gap:.5rem}aside nav a{padding:.7rem;border-radius:8px;color:var(--muted)}aside nav a.active{background:var(--panel);color:var(--text)}.timeline{border-right:1px solid var(--line)}.timeline h1{padding:1.2rem 1.5rem;border-bottom:1px solid var(--line);margin:0}.posts article{border-bottom:1px solid var(--line);padding:1.2rem 1.5rem}.posts article header{display:flex;gap:.5rem}.posts article small{color:var(--muted)}.posts img{max-width:100%;border-radius:14px}.trends{border:0}.trends h2{font-size:1rem}@media(max-width:900px){.app-shell{grid-template-columns:74px minmax(0,1fr)}.trends{display:none}.app-shell>aside{padding:.8rem}.app-shell>aside b{font-size:0}.app-shell>aside nav a{font-size:0}.app-shell>aside nav a:before{content:'•';font-size:1rem}}`}</style>
    </main>
  );
}
