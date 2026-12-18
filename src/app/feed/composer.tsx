"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/browser";

export default function Composer({ disabled = false }: { disabled?: boolean }) {
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const supabase = createClient();

  async function publish() {
    if (!body.trim()) return;
    setBusy(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) await supabase.from("posts").insert({ author_id: user.id, body: body.trim() });
    setBody("");
    setBusy(false);
    location.reload();
  }

  return <div className="composer"><textarea value={body} onChange={e => setBody(e.target.value)} placeholder={disabled ? "Entre para publicar" : "Compartilhe algo..."} maxLength={1000} disabled={disabled} /><button onClick={publish} disabled={disabled || busy || !body.trim()}>{disabled ? "Somente leitura" : busy ? "Publicando..." : "Publicar"}</button><style>{`.composer{display:grid;grid-template-columns:1fr auto;gap:.8rem;padding:1.2rem 1.5rem;border-bottom:1px solid var(--line)}textarea{min-height:74px;resize:vertical;background:var(--panel);border:1px solid var(--line);color:var(--text);padding:.8rem;border-radius:10px}.composer button{align-self:end;padding:.65rem 1rem;border:0;border-radius:999px;background:var(--accent);font-weight:700}.composer button:disabled{opacity:.45}`}</style></div>;
}
