import Link from "next/link";

export default function Home() {
  return (
    <main className="landing">
      <nav><Link href="/" className="brand-lockup"><img className="brand-primary" src="/master-logo.gif" alt="Master" /><img className="brand-secondary" src="/conselho-master-logo.png" alt="" /><b>MASTER<span>.UM</span></b></Link><div><Link href="/feed">Explorar</Link><Link href="/login">Entrar</Link><Link href="/signup" className="cta">Criar conta</Link></div></nav>
      <section>
        <p className="eyebrow">COMUNIDADE · CONVERSA · MEMÓRIA</p>
        <h1>O lugar para suas ideias encontrarem <em>pessoas.</em></h1>
        <p>Publique, participe de conversas e construa comunidades em um ambiente simples e moderado.</p>
        <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}><Link href="/feed" className="cta">Explorar publicações</Link><Link href="/signup" className="cta">Criar sua conta</Link></div>
      </section>
      <style>{`
        .landing{min-height:100vh;background:radial-gradient(circle at 75% 20%,#1c2940 0,transparent 32%),var(--bg)}
        nav{height:76px;display:flex;align-items:center;justify-content:space-between;padding:0 5vw;border-bottom:1px solid var(--line)}
        nav .brand-lockup{display:flex;align-items:center;gap:.65rem}nav .brand-lockup .brand-primary{width:42px;height:42px;object-fit:contain}nav .brand-lockup .brand-secondary{width:25px;height:25px;object-fit:contain;opacity:.72}
        nav b{letter-spacing:.12em}nav b span{color:var(--accent)}nav div{display:flex;align-items:center;gap:1.2rem}
        section{max-width:920px;padding:18vh 5vw}.eyebrow{color:var(--accent)!important;font-size:.72rem!important;letter-spacing:.22em}
        h1{font:700 clamp(3.5rem,8vw,8rem)/.88 Georgia,serif;letter-spacing:-.05em;margin:.5rem 0 1.5rem}
        h1 em{color:var(--accent)}section>p{max-width:650px;color:var(--muted);font-size:1.2rem}.cta{display:inline-block;padding:.75rem 1.1rem;background:var(--accent)!important;color:#101620!important;font-weight:700}
      `}</style>
    </main>
  );
}
