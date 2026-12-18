"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const supabase = createClient();

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) setError(authError.message);
    else location.href = "/feed";
  }

  return <main className="auth"><form onSubmit={submit}><Link href="/">MASTER<span>.UM</span></Link><h1>Entrar</h1>{error && <p className="error">{error}</p>}<label>E-mail<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label><label>Senha<input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label><button>Entrar</button><Link className="demo" href="/feed?demo=1">Explorar como visitante</Link><p>Não tem conta? <Link href="/signup">Criar conta</Link></p></form><style>{`.auth{min-height:100vh;display:grid;place-items:center}.auth form{width:min(420px,90vw);display:grid;gap:1rem}.auth form>a{font-weight:700;letter-spacing:.12em}.auth form>a span{color:var(--accent)}h1{font:700 3.5rem Georgia;margin:.5rem 0}label{display:grid;gap:.35rem;color:var(--muted)}input{padding:.8rem;background:var(--panel);border:1px solid var(--line);color:var(--text)}button,.demo{padding:.8rem;border:0;background:var(--accent);color:#101620!important;text-align:center;font-weight:700}.error{color:#ff8a8a}.auth p{color:var(--muted)}.auth p a{color:var(--accent)}`}</style></main>;
}
