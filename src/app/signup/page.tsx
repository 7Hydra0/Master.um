"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import Link from "next/link";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [message, setMessage] = useState("");
  const supabase = createClient();

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setMessage("");
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName } }
    });
    setMessage(error?.message || "Conta criada. Verifique seu e-mail quando solicitado.");
  }

  return <main className="auth"><form onSubmit={submit}><Link href="/">MASTER<span>.UM</span></Link><h1>Criar conta</h1>{message && <p>{message}</p>}<label>Nome<input value={displayName} onChange={e => setDisplayName(e.target.value)} required /></label><label>E-mail<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label><label>Senha<input type="password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} required /></label><button>Criar conta</button><p>Já tem conta? <Link href="/login">Entrar</Link></p></form><style>{`.auth{min-height:100vh;display:grid;place-items:center}.auth form{width:min(420px,90vw);display:grid;gap:1rem}.auth form>a{font-weight:700;letter-spacing:.12em}.auth form>a span{color:var(--accent)}h1{font:700 3.5rem Georgia;margin:.5rem 0}label{display:grid;gap:.35rem;color:var(--muted)}input{padding:.8rem;background:var(--panel);border:1px solid var(--line);color:var(--text)}button{padding:.8rem;border:0;background:var(--accent);font-weight:700}.auth p{color:var(--muted)}.auth p a{color:var(--accent)}`}</style></main>;
}
