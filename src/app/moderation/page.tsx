import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function Moderation() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (!profile || !["moderator", "admin"].includes(profile.role)) redirect("/feed");
  const { data: reports } = await supabase.from("reports").select("id, reason, status, created_at").order("created_at", { ascending: false });
  return <main style={{maxWidth:900,margin:"0 auto",padding:"2rem"}}><a href="/feed">← Feed</a><h1>Moderação</h1>{reports?.map(report => <article key={report.id} style={{borderBottom:"1px solid var(--line)",padding:"1rem 0"}}><b>{report.status}</b><p>{report.reason}</p></article>)}</main>;
}
