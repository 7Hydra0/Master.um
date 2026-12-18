import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import Composer from "./composer";

export default async function Feed() {
  const cookieStore = await cookies();
  const isDemo = cookieStore.get("master_demo")?.value === "1";
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const isVisitor = !user;

  const { data: fetchedPosts } = await supabase
        .from("posts")
        .select("id, body, image_url, created_at, profiles(display_name, username, avatar_url)")
        .order("created_at", { ascending: false })
        .limit(50);
  const posts = fetchedPosts?.length
    ? fetchedPosts
    : (isVisitor || isDemo)
      ? [
          { id: "demo-1", body: "Bem-vindo ao Master.um.", image_url: null, created_at: new Date().toISOString(), profiles: { display_name: "Master.um", username: "masterum", avatar_url: null } },
          { id: "demo-2", body: "Explore as publicações públicas. Crie uma conta para participar.", image_url: null, created_at: new Date().toISOString(), profiles: { display_name: "Equipe Master", username: "equipe", avatar_url: null } }
        ]
      : [];

  return (
    <main className="app-shell">
      <aside><a href="/" className="feed-brand"><img className="feed-brand-primary" src="/master-logo.gif" alt="Master" /><img className="feed-brand-secondary" src="/conselho-master-logo.png" alt="" /><b>MASTER<span>.UM</span></b></a><nav><a className="active" href="/feed">Início</a><a href="/messages">Mensagens</a><a href="/moderation">Moderação</a></nav></aside>
      <section className="timeline">
        <h1>Início {isVisitor && <small style={{fontSize:"0.65rem",color:"var(--muted)"}}> · público</small>}</h1>
        {isVisitor && <div style={{margin:"1rem 1.5rem",padding:"1rem",border:"1px solid var(--line)",borderRadius:"12px",color:"var(--muted)"}}>Você está explorando como visitante. <a href="/signup" style={{color:"var(--accent)"}}>Crie uma conta</a> ou <a href="/login" style={{color:"var(--accent)"}}>entre</a> para publicar e conversar.</div>}
        <Composer disabled={isVisitor} />
        <div className="posts">{posts?.map(post => <article key={post.id}><header><strong>{(post.profiles as any)?.display_name}</strong><small>@{(post.profiles as any)?.username}</small></header><p>{post.body}</p>{post.image_url && <img src={post.image_url} alt="" />}</article>)}</div>
      </section>
      <aside className="trends"><h2>Em foco</h2><p>Configure tópicos e sugestões aqui.</p></aside>
      <style>{`.app-shell{min-height:100vh;display:grid;grid-template-columns:220px minmax(0,680px) 280px}.app-shell>aside{padding:1.5rem;border-right:1px solid var(--line)}.feed-brand{display:flex;align-items:center;gap:.35rem}.feed-brand-primary{width:38px;height:38px;object-fit:contain}.feed-brand-secondary{width:22px;height:22px;object-fit:contain;opacity:.72}aside b span{color:var(--accent)}aside nav{display:grid;margin-top:2.5rem;gap:.5rem}aside nav a{padding:.7rem;border-radius:8px;color:var(--muted)}aside nav a.active{background:var(--panel);color:var(--text)}.timeline{border-right:1px solid var(--line)}.timeline h1{padding:1.2rem 1.5rem;border-bottom:1px solid var(--line);margin:0}.posts article{border-bottom:1px solid var(--line);padding:1.2rem 1.5rem}.posts article header{display:flex;gap:.5rem}.posts article small{color:var(--muted)}.posts img{max-width:100%;border-radius:14px}.trends{border:0}.trends h2{font-size:1rem}@media(max-width:900px){.app-shell{grid-template-columns:74px minmax(0,1fr)}.trends{display:none}.app-shell>aside{padding:.8rem}.feed-brand-primary{width:34px;height:34px}.feed-brand-secondary{display:none}.feed-brand b{display:none}.app-shell>aside nav a{font-size:0}.app-shell>aside nav a:before{content:'•';font-size:1rem}}`}</style>
    </main>
  );
}
