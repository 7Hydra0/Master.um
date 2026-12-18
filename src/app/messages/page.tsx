import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function Messages() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return <main style={{maxWidth:720,margin:"0 auto",padding:"2rem"}}><a href="/feed">← Feed</a><h1>Mensagens</h1><p>Conecte o Realtime às tabelas <code>conversations</code>, <code>conversation_members</code> e <code>messages</code>.</p><div style={{border:"1px solid var(--line)",padding:"2rem",color:"var(--muted)"}}>Nenhuma conversa selecionada.</div></main>;
}
