import React, { useEffect, useMemo, useState } from "react";
import { supabase, configured } from "./lib/supabase";
import { LayoutDashboard, ClipboardList, FileText, ShieldCheck, PawPrint, Users, CalendarDays, Folder, LogOut, Plus, Search, RefreshCw, CheckCircle2, Clock3, Menu, X, AlertTriangle, PhoneCall, MessageSquare, ExternalLink } from "lucide-react";

const sections = [
  ["Painel", LayoutDashboard], ["Demandas", ClipboardList], ["Ofícios", FileText],
  ["Defesa Civil", ShieldCheck], ["Elo Animal", PawPrint], ["Associação", Users],
  ["Agenda", CalendarDays], ["Documentos", Folder]
];
const categories = ["Infraestrutura","Meio ambiente","Assistência social","Saúde","Proteção animal","Defesa Civil","Educação","Outros"];
const statuses = ["Recebida","Em andamento","Aguardando resposta","Resolvida"];
const date = (v) => v ? new Date(v).toLocaleDateString("pt-BR") : "—";

function Auth({ onSession }) {
  const [email,setEmail] = useState(""); const [password,setPassword] = useState("");
  const [busy,setBusy] = useState(false); const [msg,setMsg] = useState("");
  async function submit(e) {
    e.preventDefault(); setBusy(true); setMsg("");
    const { data, error } = await supabase.auth.signInWithPassword({email,password});
    setBusy(false); if(error) setMsg(error.message); else onSession(data.session);
  }
  async function signup() {
    setBusy(true); setMsg("");
    const { error } = await supabase.auth.signUp({email,password});
    setBusy(false); setMsg(error ? error.message : "Cadastro solicitado. Verifique seu e-mail para confirmar a conta.");
  }
  return <main className="auth-wrap"><section className="auth-card">
    <img className="crest" src="/brasao.svg"/><p className="eyebrow">ARAUCÁRIA • PARANÁ</p>
    <h1>Gestão Comunitária<br/><span>Beira Rio</span></h1>
    <p className="muted">Acesse seu painel pessoal de gestão.</p>
    <form onSubmit={submit}><label>E-mail<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="seu@email.com"/></label>
      <label>Senha<input type="password" required minLength="6" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Mínimo de 6 caracteres"/></label>
      <button className="primary full" disabled={busy}>{busy?"Aguarde...":"Entrar"}</button></form>
    <button className="text-button" onClick={signup} disabled={busy}>Criar minha conta</button>
    {msg && <p className="notice">{msg}</p>}
  </section></main>;
}

function DefesaCivilView({ onNovaOcorrencia }) {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarAlertas() {
    setLoading(true);
    setErro("");
    try {
      const res = await fetch("/api/defesa-civil");
      const json = await res.json();
      setAlertas(json.alertas || []);
      if (json.erro) setErro(json.erro);
    } catch {
      setErro("Não foi possível atualizar os alertas agora.");
    }
    setLoading(false);
  }

  useEffect(() => { carregarAlertas(); }, []);

  return <>
    <div className="section-heading">
      <div>
        <h3>Monitoramento e Defesa Civil</h3>
        <p className="muted">Alertas meteorológicos oficiais para Araucária e Paraná</p>
      </div>
      <div style={{display:"flex", gap:"8px", flexWrap:"wrap"}}>
        <button className="secondary" onClick={carregarAlertas} disabled={loading}>
          <RefreshCw size={16}/> {loading ? "Buscando..." : "Atualizar alertas"}
        </button>
        <button className="primary" onClick={onNovaOcorrencia}>
          <Plus size={17}/> Registrar ocorrência
        </button>
      </div>
    </div>

    <section className="stats">
      <a href="tel:199" style={{textDecoration:"none", color:"inherit"}}>
        <Stat icon={<PhoneCall/>} label="Emergência Defesa Civil" value="199"/>
      </a>
      <a href="tel:193" style={{textDecoration:"none", color:"inherit"}}>
        <Stat icon={<PhoneCall/>} label="Corpo de Bombeiros" value="193"/>
      </a>
      <a href="sms:40199?body=83700000" style={{textDecoration:"none", color:"inherit"}}>
        <Stat icon={<MessageSquare/>} label="Cadastro SMS Alertas" value="40199"/>
      </a>
    </section>

    <div className="form-card" style={{marginBottom:"18px"}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"10px"}}>
        <div>
          <p className="eyebrow">BOLETIM OFICIAL • DEFESA CIVIL / INMET</p>
          <h3 style={{margin:"4px 0"}}>Alertas Vigentes na Região</h3>
        </div>
        <a className="secondary" href={"https://" + "www.defesacivil.pr.gov.br/alertas-vigentes"} target="_blank" rel="noreferrer" style={{display:"inline-flex", alignItems:"center", gap:"6px", textDecoration:"none", padding:"8px 12px", borderRadius:"10px"}}>
          Portal Defesa Civil PR <ExternalLink size={15}/>
        </a>
      </div>

      {erro && <p className="notice" style={{marginTop:"12px"}}>{erro}</p>}

      {loading ? (
        <p className="muted" style={{marginTop:"14px"}}>Consultando boletins meteorológicos em tempo real...</p>
      ) : alertas.length === 0 ? (
        <div style={{marginTop:"14px", padding:"16px", borderRadius:"12px", background:"#f0fdf4", border:"1px solid #bbf7d0", color:"#166534"}}>
          <strong>Nenhum alerta meteorológico severo ativo no momento para Araucária.</strong>
          <p style={{margin:"4px 0 0", fontSize:"0.9rem"}}>Em caso de alagamento, deslizamento ou queda de árvore no Beira Rio, acione o 199 ou registre a ocorrência acima.</p>
        </div>
      ) : (
        <div style={{display:"grid", gap:"12px", marginTop:"14px"}}>
          {alertas.map((a, idx) => {
            const corBorda = a.severidade?.includes("Grande") ? "#dc2626" : a.severidade?.includes("Perigo") ? "#ea580c" : "#eab308";
            return (
              <article key={a.id || idx} style={{padding:"16px", borderRadius:"12px", background:"#fffbeb", borderLeft:`6px solid ${corBorda}`, borderTop:"1px solid #fde68a", borderRight:"1px solid #fde68a", borderBottom:"1px solid #fde68a"}}>
                <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"6px"}}>
                  <strong style={{display:"inline-flex", alignItems:"center", gap:"6px", color:"#92400e", fontSize:"1.05rem"}}>
                    <AlertTriangle size={18}/> {a.descricao || "Alerta Meteorológico"}
                  </strong>
                  <span className="status progress">{a.severidade || "Atenção"}</span>
                </div>
                <p style={{margin:"8px 0", fontSize:"0.92rem", color:"#374151"}}>
                  <strong>Vigência:</strong> {a.inicio || "Hoje"} até {a.fim || "Aviso posterior"}
                </p>
                {a.riscos && <p style={{margin:"6px 0", fontSize:"0.9rem", color:"#4b5563"}}><strong>Riscos:</strong> {Array.isArray(a.riscos) ? a.riscos.join(" • ") : a.riscos}</p>}
                {a.instrucoes && <p style={{margin:"6px 0 0", fontSize:"0.88rem", color:"#6b7280"}}><strong>Orientação:</strong> {Array.isArray(a.instrucoes) ? a.instrucoes.join(" ") : a.instrucoes}</p>}
              </article>
            );
          })}
        </div>
      )}
    </div>
  </>;
}

export function App() {
  const [session,setSession] = useState(null); const [section,setSection] = useState("Painel");
  const [items,setItems] = useState([]); const [loading,setLoading] = useState(false);
  const [search,setSearch] = useState(""); const [showForm,setShowForm] = useState(false);
  const [error,setError] = useState(""); const [mobileNav,setMobileNav] = useState(false);
  const [form,setForm] = useState({title:"",category:"Infraestrutura",location:"",description:"",status:"Recebida",priority:"Normal"});
  useEffect(()=>{ if(!configured) return; supabase.auth.getSession().then(({data})=>setSession(data.session)); const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setSession(s)); return ()=>subscription.unsubscribe(); },[]);
  async function load() {
    if(!session) return; setLoading(true); setError("");
    const {data,error}=await supabase.from("demands").select("*").order("created_at",{ascending:false});
    if(error) setError(error.message); else setItems(data||[]); setLoading(false);
  }
  useEffect(()=>{load();},[session]);
  async function addDemand(e) {
    e.preventDefault(); setError("");
    const {error}=await supabase.from("demands").insert({...form,created_by:session.user.id});
    if(error) setError(error.message); else {setForm({title:"",category:"Infraestrutura",location:"",description:"",status:"Recebida",priority:"Normal"});setShowForm(false);load();}
  }
  async function updateStatus(id,status) {
    const {error}=await supabase.from("demands").update({status}).eq("id",id);
    if(error) setError(error.message); else load();
  }
  async function signOut(){await supabase.auth.signOut();setSession(null);}
  const filtered=useMemo(()=>items.filter(x=>[x.title,x.category,x.location,x.description].join(" ").toLowerCase().includes(search.toLowerCase())),[items,search]);
  if(!configured) return <main className="setup"><img src="/brasao.svg"/><p className="eyebrow">PRIMEIRA CONFIGURAÇÃO</p><h1>Gestão Comunitária Beira Rio</h1><p>O aplicativo está instalado no projeto, mas ainda precisa ser conectado ao seu banco de dados Supabase.</p><ol><li>Crie um projeto no Supabase.</li><li>Copie a URL e a chave pública (anon/publishable).</li><li>Crie o arquivo <code>.env</code> a partir de <code>.env.example</code>.</li><li>Execute o script <code>supabase/schema.sql</code> no SQL Editor.</li></ol><p className="warning">Não coloque a chave service_role no aplicativo. Ela é secreta.</p></main>;
  if(!session) return <Auth onSession={setSession}/>;
  const count=(s)=>items.filter(x=>x.status===s).length;
  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav?"open":""}`}>
      <div className="brand"><img src="/brasao.svg"/><div><b>GESTÃO COMUNITÁRIA</b><strong>BEIRA RIO</strong><small>ARAUCÁRIA • PR</small></div><button className="close-nav" onClick={()=>setMobileNav(false)}><X/></button></div>
      <nav>{sections.map(([name,Icon])=><button key={name} className={section===name?"nav-active":""} onClick={()=>{setSection(name);setMobileNav(false)}}><Icon size={18}/>{name}</button>)}</nav>
      <div className="sidebar-bottom"><small>ACESSO PESSOAL</small><button onClick={signOut}><LogOut size={17}/> Sair da conta</button></div>
    </aside>
    {mobileNav&&<div className="scrim" onClick={()=>setMobileNav(false)}/>}
    <main className="main">
      <header className="topbar"><button className="menu-button" onClick={()=>setMobileNav(true)}><Menu/></button><div><p className="eyebrow">PAINEL DE GESTÃO</p><h2>{section}</h2></div><div className="user-pill">{session.user.email}</div></header>
      {error&&<div className="error">{error}</div>}
      {section==="Painel" ? <>
        <section className="welcome"><div><p className="eyebrow gold">GESTÃO • TRANSPARÊNCIA • CIDADANIA</p><h1>Bem-vindo à sua<br/>central comunitária.</h1><p>Acompanhe solicitações, encaminhamentos e resultados do Beira Rio.</p></div><img src="/brasao.svg"/></section>
        <section className="stats"><Stat icon={<ClipboardList/>} label="Total de demandas" value={items.length}/><Stat icon={<Clock3/>} label="Em acompanhamento" value={items.length-count("Resolvida")}/><Stat icon={<CheckCircle2/>} label="Resolvidas" value={count("Resolvida")}/></section>
        <div className="section-heading"><div><h3>Demandas recentes</h3><p className="muted">Registros da sua gestão</p></div><button className="primary" onClick={()=>{setSection("Demandas");setShowForm(true)}}><Plus size={17}/> Nova demanda</button></div>
        <DemandTable items={items.slice(0,5)} updateStatus={updateStatus}/>
      </> : section==="Demandas" ? <>
        <div className="section-heading"><div><h3>Acompanhamento de demandas</h3><p className="muted">Cadastre e acompanhe cada solicitação.</p></div><button className="primary" onClick={()=>setShowForm(!showForm)}><Plus size={17}/> Nova demanda</button></div>
        {showForm&&<form className="form-card" onSubmit={addDemand}><h3>Nova demanda</h3><div className="form-grid"><label>Assunto<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Ex.: Bueiro entupido"/></label><label>Categoria<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label>Local<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Rua / bairro"/></label><label>Prioridade<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Normal</option><option>Alta</option><option>Urgente</option></select></label><label className="span2">Descrição<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label></div><div className="actions"><button className="primary">Salvar demanda</button><button type="button" className="secondary" onClick={()=>setShowForm(false)}>Cancelar</button></div></form>}
        <div className="searchbar"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar por assunto, categoria ou local..."/><button onClick={load} title="Atualizar"><RefreshCw size={17}/></button></div>
        <DemandTable items={filtered} updateStatus={updateStatus}/>
      </> : section==="Defesa Civil" ? <DefesaCivilView onNovaOcorrencia={()=>{
        setForm({title:"",category:"Defesa Civil",location:"Beira Rio - Araucária",description:"",status:"Recebida",priority:"Urgente"});
        setSection("Demandas");
        setShowForm(true);
      }}/> : <section className="coming"><div className="coming-icon">{React.createElement(sections.find(s=>s[0]===section)?.[1]||Folder,{size:30})}</div><p className="eyebrow">MÓDULO PLANEJADO</p><h2>{section}</h2><p>Este módulo faz parte da estrutura da Gestão Comunitária Beira Rio e será desenvolvido na próxima etapa. Os dados deste módulo ainda não são cadastrados nesta versão.</p></section>}
      <footer>GESTÃO COMUNITÁRIA BEIRA RIO <span>•</span> Trabalho que se vê, confiança que se sente.</footer>
    </main>
  </div>;
}
function Stat({icon,label,value}){return <article className="stat-card"><div className="stat-icon">{icon}</div><div><strong>{value}</strong><span>{label}</span></div></article>}
function DemandTable({items,updateStatus}){return <div className="table-card">{items.length===0?<p className="empty">Nenhuma demanda cadastrada ainda.</p>:<div className="table-scroll"><table><thead><tr><th>Demanda</th><th>Categoria</th><th>Local</th><th>Situação</th><th>Atualizar</th></tr></thead><tbody>{items.map(x=><tr key={x.id}><td><b>{x.title}</b><small>{date(x.created_at)} • {x.priority}</small></td><td>{x.category}</td><td>{x.location||"—"}</td><td><span className={`status ${x.status==="Resolvida"?"done":x.status==="Em andamento"?"progress":""}`}>{x.status}</span></td><td><select value={x.status} onChange={e=>updateStatus(x.id,e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></td></tr>)}</tbody></table></div>}</div>}

