import React, { useEffect, useMemo, useState } from "react";
import { supabase, configured } from "./lib/supabase";
import { LayoutDashboard, ClipboardList, FileText, ShieldCheck, PawPrint, Users, CalendarDays, Folder, LogOut, Plus, Search, RefreshCw, CheckCircle2, Clock3, Menu, X, ExternalLink, AlertTriangle, Stethoscope, Copy, Check, PhoneCall, MessageSquare } from "lucide-react";
import { UserPlus } from "lucide-react";
import { SejaAssociadoView } from "./components/SejaAssociadoView";

const sections = [
  ["Painel", LayoutDashboard], ["Demandas", ClipboardList], ["Ofícios", FileText],["CRAS Tupy", Users],
["Defesa Civil", ShieldCheck], ["Elo Animal", PawPrint], ["Associação", Users],  ["Seja um Associado", UserPlus],
  
  ["Agenda", CalendarDays], ["Documentos", Folder]
];
const categories = ["Infraestrutura","Meio ambiente","Assistência social","Saúde","Proteção animal","Defesa Civil","Educação","Outros"];
const statuses = [
  "Recebida",
  "Encaminhada",
  "Aguardando resposta",
  "Em andamento",
  "Executada / Feita",
  "Resolvida",
  "Sem retorno / Parada",
  "Sem previsão / Negada"
];

const date = (v) => v ? new Date(v).toLocaleDateString("pt-BR") : "—";
const WHATSAPP_MEIO_AMBIENTE = "554136147483";
const ATENDE_NET_ARAUCARIA = "https://araucaria.atende.net/";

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
function CrasTupyView() {
  const STORAGE_KEY = "beira_rio_cras_tupy_eventos_v1";

  const [eventos, setEventos] = useState(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) {
        const parsed = JSON.parse(salvo);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [
      {
        id: "mutirao-previsto-2027",
        titulo: "Mutirões e Ações na Comunidade",
        data: "Programação prevista para o próximo ano",
        horario: "A definir",
        local: "Associação / Comunidade Beira Rio",
        descricao:
          "Atendimentos, orientações e mutirões do CRAS Tupy anunciados aqui para a comunidade.",
      },
    ];
  });

  const [titulo, setTitulo] = useState("");
  const [dataEvento, setDataEvento] = useState("");
  const [horario, setHorario] = useState("");
  const [localEvento, setLocalEvento] = useState("Comunidade Beira Rio");
  const [descricao, setDescricao] = useState("");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(eventos));
    } catch (_) {}
  }, [eventos]);

  function handleAdicionarEvento(e) {
    e.preventDefault();
    if (!titulo.trim()) {
      setAviso("Informe o nome do evento ou mutirão.");
      return;
    }

    const novoEvento = {
      id: `${Date.now()}`,
      titulo: titulo.trim(),
      data: dataEvento.trim() || "A confirmar",
      horario: horario.trim() || "A confirmar",
      local: localEvento.trim() || "Comunidade Beira Rio",
      descricao: descricao.trim(),
    };

    setEventos((prev) => [novoEvento, ...prev]);
    setTitulo("");
    setDataEvento("");
    setHorario("");
    setDescricao("");
    setAviso("Evento adicionado na página do CRAS Tupy!");
  }

  function handleRemoverEvento(id) {
    setEventos((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="form-card">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <div>
          <span className="muted" style={{ fontSize: "12px", fontWeight: 600 }}>
            PARCERIA COMUNITÁRIA • ASSISTÊNCIA SOCIAL
          </span>
          <h3 style={{ marginTop: "4px", marginBottom: "4px" }}>
            CRAS Tupy — Assistência Social perto de você
          </h3>
          <p className="muted" style={{ margin: 0 }}>
            Rua Jardineira, 357 • Campina da Barra – Araucária/PR
          </p>
          <p className="muted" style={{ margin: "4px 0 0 0" }}>
            Seg a qui: 8h às 12h e 13h às 17h • Sex: 13h às 17h
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <a
            href="https://wa.me/5541992894425?text=Ol%C3%A1%2C%20CRAS%20Tupy!%20Venho%20pelo%20aplicativo%20da%20Associa%C3%A7%C3%A3o%20de%20Moradores%20Beira%20Rio%20e%20gostaria%20de%20atendimento."
            target="_blank"
            rel="noopener noreferrer"
            className="primary"
            style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            WhatsApp CRAS (41) 99289-4425
          </a>
          <a
            href="tel:+554136141779"
            className="secondary"
            style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            Ligar (41) 3614-1779
          </a>
        </div>
      </div>

      {/* Criador de Eventos e Mutirões do CRAS Tupy */}
      <div
        style={{
          marginTop: "20px",
          padding: "14px",
          borderRadius: "8px",
          background: "#f8fafc",
        }}
      >
        <strong>Eventos e Mutirões na Comunidade</strong>
        <p className="muted" style={{ margin: "4px 0 12px 0", fontSize: "13px" }}>
          Cadastre aqui as datas de mutirões, encontros e ações do CRAS Tupy na comunidade.
        </p>

        <form onSubmit={handleAdicionarEvento}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "10px",
            }}
          >
            <div>
              <label>Nome do evento ou mutirão</label>
              <input
                type="text"
                placeholder="Ex.: Mutirão Cadastro Único"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
              />
            </div>

            <div>
              <label>Data</label>
              <input
                type="text"
                placeholder="Ex.: 15/02/2027 ou A definir"
                value={dataEvento}
                onChange={(e) => setDataEvento(e.target.value)}
              />
            </div>

            <div>
              <label>Horário</label>
              <input
                type="text"
                placeholder="Ex.: 9h às 12h"
                value={horario}
                onChange={(e) => setHorario(e.target.value)}
              />
            </div>

            <div>
              <label>Local</label>
              <input
                type="text"
                placeholder="Ex.: Comunidade Beira Rio"
                value={localEvento}
                onChange={(e) => setLocalEvento(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginTop: "10px" }}>
            <label>Detalhes / Informações para os moradores</label>
            <input
              type="text"
              placeholder="Ex.: Levar RG, CPF e comprovante de residência"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "10px",
              marginTop: "12px",
            }}
          >
            <button type="submit" className="primary">
              Publicar evento do CRAS
            </button>
            {aviso && (
              <span className="muted" style={{ fontSize: "13px" }}>
                {aviso}
              </span>
            )}
          </div>
        </form>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "10px",
            marginTop: "14px",
          }}
        >
          {eventos.map((ev) => (
            <div
              key={ev.id}
              style={{
                padding: "12px",
                borderRadius: "8px",
                background: "#ffffff",
                border: "1px solid #e2e8f0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "8px",
                }}
              >
                <strong>{ev.titulo}</strong>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => handleRemoverEvento(ev.id)}
                  style={{ padding: "4px 8px", fontSize: "12px" }}
                >
                  Excluir
                </button>
              </div>
              <p className="muted" style={{ margin: "4px 0", fontSize: "13px" }}>
                Data: {ev.data} • Horário: {ev.horario}
              </p>
              <p className="muted" style={{ margin: "0 0 4px 0", fontSize: "13px" }}>
                Local: {ev.local}
              </p>
              {ev.descricao && (
                <p className="muted" style={{ margin: 0, fontSize: "13px" }}>
                  {ev.descricao}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Grupos, Oficinas e Programas */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        <div style={{ padding: "12px", borderRadius: "8px", background: "#f8fafc" }}>
          <strong>Grupos, Oficinas e Cadastro Único</strong>
          <ul className="muted" style={{ margin: "8px 0 0 18px", padding: 0, lineHeight: 1.5 }}>
            <li><strong>Cadastro Único:</strong> agendamento realizado no CRAS</li>
            <li><strong>Acolhida Coletiva – PAIF:</strong> 1ª quinta (9h) e 3ª quinta (14h)</li>
            <li><strong>Oficina BPC:</strong> 2ª segunda-feira do mês, às 9h (idosos e PcD)</li>
            <li><strong>Convivência:</strong> Intergeracional e para Adolescentes</li>
          </ul>
        </div>

        <div style={{ padding: "12px", borderRadius: "8px", background: "#f8fafc" }}>
          <strong>Programas e Benefícios</strong>
          <ul className="muted" style={{ margin: "8px 0 0 18px", padding: 0, lineHeight: 1.5 }}>
            <li><strong>Federal:</strong> Bolsa Família (até R$ 218/pessoa), BPC (até R$ 405,25/pessoa), Tarifa Social de Energia e Gás do Povo (até R$ 810,50/pessoa), Passe Livre Interestadual, ID Jovem / Carteira do Idoso e Dignidade Menstrual</li>
            <li><strong>Estadual:</strong> Tarifa Social Sanepar, Leite das Crianças, Passe Livre + Metrocard e Carteira da Pessoa Idosa Paranaense</li>
            <li><strong>Municipal:</strong> Auxílio Natalidade, Auxílio Funeral + PRC e OAB Cidadania</li>
          </ul>
        </div>
      </div>

      {/* Material Visual do CRAS Tupy */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        <img
          src="/Screenshot_20261214-115037~2.jpg"
          alt="Informações gerais e contatos do CRAS Tupy"
          style={{ width: "100%", borderRadius: "8px", objectFit: "cover" }}
        />
        <img
          src="/Screenshot_20261214-115043~2.jpg"
          alt="Grupos, oficinas, Cadastro Único e benefícios do CRAS Tupy"
          style={{ width: "100%", borderRadius: "8px", objectFit: "cover" }}
        />
      </div>

      <p className="muted" style={{ marginTop: "14px", marginBottom: 0, fontSize: "13px" }}>
        Todo atendimento no CRAS é gratuito e você não precisa de intermediários.
      </p>
    </div>
  );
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
    <div
      className="form-card"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "18px",
        marginBottom: "16px",
      }}>
      <img
        src="/IMG_8333115c-94bc-47a9-85d4-44825a64ceec.png"
        alt="Alertas da Defesa Civil Paraná — Prevenção, Informação e Segurança"
        style={{
          width: "132px",
          height: "132px",
          objectFit: "contain",
          borderRadius: "999px",
          flexShrink: 0,
        }} />
      <div style={{ flex: "1 1 240px" }}>
        <p className="eyebrow">DEFESA CIVIL SOMOS TODOS NÓS</p>
        <h3 style={{ marginTop: "4px" }}>Prevenção, informação e segurança no Beira Rio</h3>
        <p className="muted">
          Acompanhe avisos meteorológicos, canais de emergência e ocorrências da comunidade.
        </p>
      </div>
    </div>
    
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

function AssociacaoView({ session }) {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [filterType, setFilterType] = useState("Todos");
  const [copiedId, setCopiedId] = useState("");

  const [form, setForm] = useState({
    notice_type: "Convocacao",
    title: "",
    event_date: "",
    event_time: "",
    location: "",
    agenda: "",
    status: "Convocado",
    minute_status: "Pendente"
  });

  async function loadNotices() {
    setLoading(true);
    setErrorMsg("");
    try {
      const { data, error } = await supabase
        .from("association_notices")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setNotices(data || []);
      }
    } catch {
      setErrorMsg("Não foi possível carregar o mural da associação.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotices();
  }, []);

  async function handleAddNotice(e) {
    e.preventDefault();
    if (!form.title.trim()) return;

    setSaving(true);
    setErrorMsg("");
    setFeedbackMsg("");

    try {
      const payload = {
        notice_type: form.notice_type,
        title: form.title.trim(),
        event_date: form.event_date.trim(),
        event_time: form.event_time.trim(),
        location: form.location.trim(),
        agenda: form.agenda.trim(),
        status: form.status,
        minute_status: form.minute_status,
        created_by: session?.user?.email || "Diretoria"
      };

      const { error } = await supabase
        .from("association_notices")
        .insert([payload]);

      if (error) {
        setErrorMsg(error.message);
      } else {
        setForm({
          notice_type: "Convocacao",
          title: "",
          event_date: "",
          event_time: "",
          location: "",
          agenda: "",
          status: "Convocado",
          minute_status: "Pendente"
        });
        setFeedbackMsg("Registo guardado no mural da associação.");
        await loadNotices();
      }
    } catch {
      setErrorMsg("Erro ao guardar o registo.");
    } finally {
      setSaving(false);
    }
  }
const [conquistas, setConquistas] = useState([]);
  const [loadingConquistas, setLoadingConquistas] = useState(true);
  const [savingConquista, setSavingConquista] = useState(false);
  const [conquistaForm, setConquistaForm] = useState({
    titulo: "",
    descricao: "",
    numero_destaque: "",
    data_conquista: new Date().toISOString().slice(0, 10),
  });

  async function loadConquistas() {
    setLoadingConquistas(true);
    try {
      const { data, error } = await supabase
        .from("conquistas")
        .select("*")
        .order("data_conquista", { ascending: false });

      if (!error) {
        setConquistas(data || []);
      }
    } catch (_) {
    } finally {
      setLoadingConquistas(false);
    }
  }

  useEffect(() => {
    loadConquistas();
  }, []);

  async function handleAddConquista(e) {
    e.preventDefault();
    if (!conquistaForm.titulo.trim()) return;

    setSavingConquista(true);
    try {
      const payload = {
        titulo: conquistaForm.titulo.trim(),
        descricao: conquistaForm.descricao.trim(),
        numero_destaque: conquistaForm.numero_destaque.trim(),
        data_conquista:
          conquistaForm.data_conquista || new Date().toISOString().slice(0, 10),
      };

      const { error } = await supabase.from("conquistas").insert([payload]);

      if (!error) {
        setConquistaForm({
          titulo: "",
          descricao: "",
          numero_destaque: "",
          data_conquista: new Date().toISOString().slice(0, 10),
        });
        await loadConquistas();
      }
    } catch (_) {
    } finally {
      setSavingConquista(false);
    }
  }

  async function handleDeleteConquista(id) {
    try {
      const { error } = await supabase.from("conquistas").delete().eq("id", id);
      if (!error) {
        await loadConquistas();
      }
    } catch (_) {
    }
  }
  async function handleStatusChange(id, nextStatus) {
    setErrorMsg("");
    const { error } = await supabase
      .from("association_notices")
      .update({ status: nextStatus })
      .eq("id", id);

    if (error) {
      setErrorMsg(error.message);
    } else {
      await loadNotices();
    }
  }

  async function handleMinuteStatusChange(id, nextMinuteStatus) {
    setErrorMsg("");
    const { error } = await supabase
      .from("association_notices")
      .update({ minute_status: nextMinuteStatus })
      .eq("id", id);

    if (error) {
      setErrorMsg(error.message);
    } else {
      await loadNotices();
    }
  }

  async function handleDeleteNotice(id) {
    setErrorMsg("");
    const { error } = await supabase
      .from("association_notices")
      .delete()
      .eq("id", id);

    if (error) {
      setErrorMsg(error.message);
    } else {
      await loadNotices();
    }
  }

  function buildShareText(item) {
    const linhas = [
      `*Associação de Moradores Beira Rio — ${item.notice_type}*`,
      `*${item.title}*`
    ];
    if (item.event_date || item.event_time) {
      linhas.push(`Data/Hora: ${item.event_date || "A confirmar"} ${item.event_time ? `às ${item.event_time}` : ""}`.trim());
    }
    if (item.location) {
      linhas.push(`Local: ${item.location}`);
    }
    if (item.agenda) {
      linhas.push(`\nPauta / Detalhes:\n${item.agenda}`);
    }
    linhas.push(`\n_Juntos somos mais fortes! — Campina da Barra, Araucária/PR_`);
    return linhas.join("\n");
  }

  async function handleCopyText(item) {
    const text = buildShareText(item);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(""), 2000);
    } catch {
      setFeedbackMsg("Não foi possível copiar automaticamente neste dispositivo.");
    }
  }

  const visibleNotices =
    filterType === "Todos"
      ? notices
      : notices.filter((item) => item.notice_type === filterType);
    return (
    <section className="association-module">
      <div className="section-heading">
        <div>
          <h2>Associação de Moradores Beira Rio</h2>
          <p className="muted">
            Campina da Barra — Araucária/PR • Juntos somos mais fortes!
          </p>
        </div>
        <button
          type="button"
          className="secondary"
          onClick={loadNotices}
          disabled={loading}
        >
          {loading ? "A atualizar..." : "Atualizar mural"}
        </button>
      </div>
<header className="associacao-hero" style={{ marginBottom: "16px" }}>
  <img
    src="/file_00000000ce28820e9c5053218c22c0c8.png"
    alt="Associação de Moradores Beira Rio — Missão, Visão e Valores"
    style={{
      width: "100%",
      maxWidth: "1120px",
      height: "auto",
      display: "block",
      margin: "0 auto",
      borderRadius: "16px",
      boxShadow: "0 10px 28px rgba(15, 23, 42, 0.14)",
    }}
  />
</header>
      

      <div className="notice" style={{ marginBottom: "16px" }}>
        <strong>Fluxo de Atas e Estatuto:</strong> As atas são redigidas após a
        sessão, lidas e votadas na próxima assembleia (~30 dias depois) e, só
        após aprovadas, entram na aba <strong>Documentos</strong> — onde também
        fica o <strong>Estatuto</strong>. Aqui no mural ficam as convocações,
        chamados de reunião e avisos da diretoria.
      </div>

      <form className="form-card" onSubmit={handleAddNotice} style={{ marginBottom: "16px" }}>
        <h3>Novo registo no mural</h3>
        <p className="muted">
          Registe convocações de assembleia, chamados de reunião ou avisos
          para apoio da diretoria e divulgação nos grupos.
        </p>

        <div className="form-grid">
          <label>
            Tipo de registo
            <select
              value={form.notice_type}
              onChange={(e) => setForm({ ...form, notice_type: e.target.value })}
            >
              <option value="Convocacao">Convocação de Assembleia</option>
              <option value="Reuniao">Chamado de Reunião</option>
              <option value="Aviso">Aviso Geral</option>
            </select>
          </label>

          <label>
            Título *
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Ex.: Convocação — Assembleia Geral Ordinária"
            />
          </label>

          <label>
            Data
            <input
              type="text"
              value={form.event_date}
              onChange={(e) => setForm({ ...form, event_date: e.target.value })}
              placeholder="Ex.: 25/01/2027"
            />
          </label>

          <label>
            Horário
            <input
              type="text"
              value={form.event_time}
              onChange={(e) => setForm({ ...form, event_time: e.target.value })}
              placeholder="Ex.: 19h30 (1ª chamada)"
            />
          </label>

          <label>
            Local / Link
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Ex.: Associação / Salão comunitário"
            />
          </label>

          <label>
            Situação do aviso
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="Convocado">Convocado</option>
              <option value="Publicado">Publicado</option>
              <option value="Realizado">Realizado</option>
              <option value="Encerrado">Encerrado</option>
            </select>
          </label>

          <label>
            Ciclo da ata
            <select
              value={form.minute_status}
              onChange={(e) => setForm({ ...form, minute_status: e.target.value })}
            >
              <option value="Pendente">Pendente (aguarda sessão / ~30 dias)</option>
              <option value="Em redacao">Ata em redação</option>
              <option value="Em votacao">Aguardando votação na próxima sessão</option>
              <option value="Aprovada">Aprovada e enviada para Documentos</option>
            </select>
          </label>

          <label className="span2">
            Pauta / Texto base para divulgação
            <textarea
              rows="4"
              value={form.agenda}
              onChange={(e) => setForm({ ...form, agenda: e.target.value })}
              placeholder="Escreva a pauta, orientações aos moradores ou texto base para copiar nos grupos..."
            />
          </label>
        </div>

        <div className="actions">
          <button type="submit" className="primary" disabled={saving}>
            {saving ? "A guardar..." : "Publicar no mural"}
          </button>
        </div>

        {feedbackMsg && <p className="notice" style={{ marginTop: "12px" }}>{feedbackMsg}</p>}
        {errorMsg && <p className="error" style={{ marginTop: "12px" }}>{errorMsg}</p>}
      </form>

      <div className="section-heading">
        <div>
          <h3>Mural da Diretoria</h3>
          <p className="muted">
            Beira Rio unido por uma comunidade mais forte, segura e feliz!
          </p>
        </div>
        <label>
          Filtrar tipo
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="Todos">Todos</option>
            <option value="Convocacao">Convocação de Assembleia</option>
            <option value="Reuniao">Chamado de Reunião</option>
            <option value="Aviso">Aviso Geral</option>
          </select>
        </label>
      </div>

      {loading ? (
        <p className="muted">A carregar registos...</p>
      ) : visibleNotices.length === 0 ? (
        <p className="muted">Nenhum registo encontrado neste filtro.</p>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          {visibleNotices.map((item) => (
            <article key={item.id} className="form-card">
              <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
                <strong>{item.notice_type}</strong>
                <span>{item.status}</span>
              </div>

              <h4 style={{ margin: "6px 0" }}>{item.title}</h4>

              {(item.event_date || item.event_time || item.location) && (
                <p className="muted" style={{ margin: "4px 0" }}>
                  {item.event_date ? `Data: ${item.event_date}` : ""}
                  {item.event_time ? ` • Hora: ${item.event_time}` : ""}
                  {item.location ? ` • Local: ${item.location}` : ""}
                </p>
              )}

              {item.agenda && (
                <p style={{ whiteSpace: "pre-line", margin: "8px 0" }}>
                  {item.agenda}
                </p>
              )}

              <p className="muted" style={{ fontSize: "0.9rem", margin: "6px 0" }}>
                Ata: <strong>{item.minute_status}</strong>
              </p>

              <div className="form-grid" style={{ marginTop: "8px" }}>
                <label>
                  Alterar situação
                  <select
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value)}
                  >
                    <option value="Convocado">Convocado</option>
                    <option value="Publicado">Publicado</option>
                    <option value="Realizado">Realizado</option>
                    <option value="Encerrado">Encerrado</option>
                  </select>
                </label>

                <label>
                  Atualizar ciclo da ata
                  <select
                    value={item.minute_status}
                    onChange={(e) => handleMinuteStatusChange(item.id, e.target.value)}
                  >
                    <option value="Pendente">Pendente (aguarda sessão / ~30 dias)</option>
                    <option value="Em redacao">Ata em redação</option>
                    <option value="Em votacao">Aguardando votação na próxima sessão</option>
                    <option value="Aprovada">Aprovada e enviada para Documentos</option>
                  </select>
                </label>
              </div>

              <div className="actions" style={{ marginTop: "10px" }}>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => handleCopyText(item)}
                >
                  {copiedId === item.id ? "Texto copiado!" : "Copiar texto para grupo"}
                </button>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => handleDeleteNotice(item.id)}
                >
                  Excluir
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
            <div style={{ marginTop: "24px" }}>
        <h3>A Associação fez:</h3>

        <form
          onSubmit={handleAddConquista}
          className="form-card"
          style={{ marginBottom: "14px" }}
        >
          <div className="form-grid">
            <label>
              Conquista
              <input
                type="text"
                required
                placeholder="Ex.: Mutirão Beira Rio Limpa"
                value={conquistaForm.titulo}
                onChange={(e) =>
                  setConquistaForm((prev) => ({
                    ...prev,
                    titulo: e.target.value,
                  }))
                }
              />
            </label>

            <label>
              Número / Destaque
              <input
                type="text"
                placeholder="Ex.: 45 famílias atendidas"
                value={conquistaForm.numero_destaque}
                onChange={(e) =>
                  setConquistaForm((prev) => ({
                    ...prev,
                    numero_destaque: e.target.value,
                  }))
                }
              />
            </label>

            <label>
              Data
              <input
                type="date"
                value={conquistaForm.data_conquista}
                onChange={(e) =>
                  setConquistaForm((prev) => ({
                    ...prev,
                    data_conquista: e.target.value,
                  }))
                }
              />
            </label>
          </div>

          <label style={{ display: "block", marginTop: "10px" }}>
            Descrição
            <textarea
              rows="2"
              placeholder="Detalhes do que foi realizado ou conquistado..."
              value={conquistaForm.descricao}
              onChange={(e) =>
                setConquistaForm((prev) => ({
                  ...prev,
                  descricao: e.target.value,
                }))
              }
            />
          </label>

          <div className="actions" style={{ marginTop: "10px" }}>
            <button type="submit" disabled={savingConquista}>
              {savingConquista ? "A guardar..." : "Adicionar conquista"}
            </button>
          </div>
        </form>

        {loadingConquistas ? (
          <p className="muted">A carregar conquistas...</p>
        ) : conquistas.length === 0 ? (
          <p className="muted">Ainda não há conquistas registadas.</p>
        ) : (
          <div style={{ display: "grid", gap: "12px" }}>
            {conquistas.map((item) => (
              <article key={item.id} className="form-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <strong>{item.titulo}</strong>
                  <span>{item.data_conquista}</span>
                </div>

                {item.numero_destaque && (
                  <p style={{ margin: "6px 0" }}>
                    <strong>{item.numero_destaque}</strong>
                  </p>
                )}

                {item.descricao && (
                  <p
                    className="muted"
                    style={{ whiteSpace: "pre-line", margin: "6px 0" }}
                  >
                    {item.descricao}
                  </p>
                )}

                <div className="actions" style={{ marginTop: "10px" }}>
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => handleDeleteConquista(item.id)}
                  >
                    Excluir
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}
function OficiosView() {
  const anoAtual = new Date().getFullYear();
  const [oficios, setOficios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [busca, setBusca] = useState("");
  const [numero, setNumero] = useState(`01/${anoAtual}`);
  const [titulo, setTitulo] = useState("");
  const [destinatario, setDestinatario] = useState("");
  const [dataEnvio, setDataEnvio] = useState(new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState("Enviado por e-mail");

  function proximoNumeroSugerido(lista, anoRef) {
    const prefixo = `/${anoRef}`;
    let maior = 0;
    for (const item of lista || []) {
      const txt = String(item.numero || "").trim();
      if (txt.endsWith(prefixo)) {
        const parteNum = parseInt(txt.split("/")[0], 10);
        if (!Number.isNaN(parteNum) && parteNum > maior) maior = parteNum;
      }
    }
    return `${String(maior + 1).padStart(2, "0")}/${anoRef}`;
  }

  async function carregarOficios() {
    setLoading(true);
    setMsg("");
    const { data, error } = await supabase
      .from("oficios")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMsg(`Erro ao carregar ofícios: ${error.message}`);
      setOficios([]);
    } else {
      const lista = data || [];
      setOficios(lista);
      setNumero(proximoNumeroSugerido(lista, anoAtual));
    }
    setLoading(false);
  }

  useEffect(() => {
    carregarOficios();
  }, []);

  async function handleSalvarOficio(e) {
    e.preventDefault();
    if (!numero.trim() || !titulo.trim()) {
      setMsg("Preencha o número do ofício e o título/assunto.");
      return;
    }
    setSaving(true);
    setMsg("");

    const anoExtraido = parseInt(String(numero).split("/")[1], 10) || anoAtual;

    const { error } = await supabase.from("oficios").insert([
      {
        numero: numero.trim(),
        ano: anoExtraido,
        titulo: titulo.trim(),
        destinatario: destinatario.trim() || null,
        data_envio: dataEnvio || new Date().toISOString().slice(0, 10),
        status,
      },
    ]);

    setSaving(false);

    if (error) {
      setMsg(`Erro ao registrar ofício: ${error.message}`);
      return;
    }

    setTitulo("");
    setDestinatario("");
    setMsg(`Ofício ${numero.trim()} registrado com sucesso.`);
    await carregarOficios();
  }

  async function handleExcluirOficio(id, numOficio) {
    const { error } = await supabase.from("oficios").delete().eq("id", id);
    if (error) {
      setMsg(`Erro ao excluir: ${error.message}`);
    } else {
      setMsg(`Registro ${numOficio} removido.`);
      await carregarOficios();
    }
  }

  const filtrados = oficios.filter((item) => {
    const q = busca.trim().toLowerCase();
    if (!q) return true;
    return (
      String(item.numero || "").toLowerCase().includes(q) ||
      String(item.titulo || "").toLowerCase().includes(q) ||
      String(item.destinatario || "").toLowerCase().includes(q)
    );
  });

  const ultimoOficio = oficios[0] || null;

  return (
    <section className="association-module">
      <div className="section-heading">
        <div>
          <h2>Ofícios</h2>
          <p className="muted">Controle numérico de ofícios encaminhados por e-mail</p>
        </div>
      </div>

      <div className="form-card" style={{ marginBottom: "16px" }}>
        <p className="muted" style={{ marginBottom: "6px" }}>Último ofício registrado</p>
        {ultimoOficio ? (
          <div>
            <strong>Ofício {ultimoOficio.numero}</strong> — {ultimoOficio.titulo}
            {ultimoOficio.destinatario ? ` (${ultimoOficio.destinatario})` : ""}
          </div>
        ) : (
          <div>Nenhum ofício registrado ainda. Próximo sugerido: <strong>{numero}</strong></div>
        )}
      </div>

      <form className="form-card" onSubmit={handleSalvarOficio} style={{ marginBottom: "16px" }}>
        <h3>Registrar número de ofício</h3>
        <div style={{ display: "grid", gap: "10px" }}>
          <label>
            Número / Ano (ex.: 01/{anoAtual})
            <input
              type="text"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
              required
            />
          </label>
          <label>
            Título / Assunto
            <input
              type="text"
              placeholder="Ex.: Solicitação de roçada e limpeza na praça"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </label>
          <label>
            Destinatário / Secretaria (opcional)
            <input
              type="text"
              placeholder="Ex.: Secretaria de Obras / Meio Ambiente"
              value={destinatario}
              onChange={(e) => setDestinatario(e.target.value)}
            />
          </label>
          <label>
            Data de envio
            <input
              type="date"
              value={dataEnvio}
              onChange={(e) => setDataEnvio(e.target.value)}
            />
          </label>
          <label>
            Situação
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Enviado por e-mail">Enviado por e-mail</option>
              <option value="Emitido">Emitido</option>
              <option value="Aguardando resposta">Aguardando resposta</option>
            </select>
          </label>
        </div>
        <div style={{ marginTop: "12px" }}>
          <button type="submit" className="primary" disabled={saving}>
            {saving ? "Salvando..." : "Salvar número do ofício"}
          </button>
        </div>
        {msg && <p className="notice" style={{ marginTop: "10px" }}>{msg}</p>}
      </form>

      <div className="form-card">
        <h3>Histórico de numeração</h3>
        <div className="searchbar" style={{ marginBottom: "12px" }}>
          <input
            type="text"
            placeholder="Buscar por número, título ou secretaria..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="muted">Carregando registros...</p>
        ) : filtrados.length === 0 ? (
          <p className="muted">Nenhum ofício encontrado.</p>
        ) : (
          <div style={{ display: "grid", gap: "10px" }}>
            {filtrados.map((item) => (
              <div
                key={item.id}
                style={{
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  padding: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <div>
                  <div>
                    <strong>Ofício {item.numero}</strong>{" "}
                    <span className="muted">• {item.data_envio || ""}</span>
                  </div>
                  <div style={{ marginTop: "4px" }}>{item.titulo}</div>
                  <div className="muted" style={{ fontSize: "0.9em", marginTop: "2px" }}>
                    {item.destinatario ? `Para: ${item.destinatario} • ` : ""}
                    {item.status || "Enviado por e-mail"}
                  </div>
                </div>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => handleExcluirOficio(item.id, item.numero)}
                >
                  Excluir
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
                                                                 }
function AgendaCalendario() {
  const [ano, setAno] = useState(2026);
  const [mes, setMes] = useState(0); // 0 = Janeiro, 11 = Dezembro
  const [diaSelecionado, setDiaSelecionado] = useState("2026-01-15");
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [erro, setErro] = useState("");
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState({
    tipo: "Assembleia Geral",
    titulo: "",
    horario: "",
    local: "",
    descricao: "",
    aviso_10_dias: true,
    urgente: false,
  });

  function formatarDataISO(a, m, d) {
    const mm = String(m + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    return `${a}-${mm}-${dd}`;
  }

  async function carregarEventos() {
    setLoading(true);
    setErro("");
    try {
      const { data, error } = await supabase
        .from("agenda_eventos")
        .select("*")
        .gte("data_evento", "2026-01-01")
        .lte("data_evento", "2027-12-31")
        .order("data_evento", { ascending: true });

      if (error) {
        setErro(error.message);
      } else {
        setEventos(data || []);
      }
    } catch {
      setErro("Não foi possível carregar os eventos da agenda.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarEventos();
  }, []);

  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const totalDiasMes = new Date(ano, mes + 1, 0).getDate();
  const nomeMes = new Date(ano, mes, 1).toLocaleDateString("pt-BR", {
    month: "long",
  });

  const eventosDoDia = eventos.filter((ev) => ev.data_evento === diaSelecionado);

  function selecionarDia(diaNumero) {
    const iso = formatarDataISO(ano, mes, diaNumero);
    setDiaSelecionado(iso);
    setMsg("");
    setErro("");
  }

  function mesAnterior() {
    if (mes > 0) {
      setMes(mes - 1);
    } else if (ano > 2026) {
      setAno(2026);
      setMes(11);
    }
  }

  function proximoMes() {
    if (mes < 11) {
      setMes(mes + 1);
    } else if (ano < 2027) {
      setAno(2027);
      setMes(0);
    }
  }

  async function salvarEvento(e) {
    e.preventDefault();
    if (!form.titulo.trim()) {
      setErro("Informe o título do evento.");
      return;
    }

    setSaving(true);
    setErro("");
    setMsg("");

    try {
      const payload = {
        data_evento: diaSelecionado,
        tipo: form.tipo,
        titulo: form.titulo.trim(),
        horario: form.horario.trim() || null,
        local: form.local.trim() || null,
        descricao: form.descricao.trim() || null,
        aviso_10_dias: form.aviso_10_dias,
        urgente: form.urgente,
      };

      const { error } = await supabase.from("agenda_eventos").insert([payload]);
      if (error) {
        setErro(error.message);
      } else {
        setMsg("Evento salvo na agenda.");
        setForm((prev) => ({
          ...prev,
          titulo: "",
          horario: "",
          local: "",
          descricao: "",
        }));
        await carregarEventos();
      }
    } catch {
      setErro("Erro ao salvar o evento.");
    } finally {
      setSaving(false);
    }
  }

  async function excluirEvento(id) {
    setErro("");
    setMsg("");
    const { error } = await supabase.from("agenda_eventos").delete().eq("id", id);
    if (error) {
      setErro(error.message);
    } else {
      setMsg("Evento removido.");
      await carregarEventos();
    }
  }

  const celulas = [];
  for (let i = 0; i < primeiroDiaSemana; i++) {
    celulas.push(<div key={`vazio-${i}`} />);
  }
  for (let d = 1; d <= totalDiasMes; d++) {
    const iso = formatarDataISO(ano, mes, d);
    const qtd = eventos.filter((ev) => ev.data_evento === iso).length;
    const selecionado = diaSelecionado === iso;

    celulas.push(
      <button
        key={iso}
        type="button"
        className={selecionado ? "primary" : "secondary"}
        style={{ padding: "8px 4px", position: "relative" }}
        onClick={() => selecionarDia(d)}
      >
        <div>{d}</div>
        {qtd > 0 && (
          <small style={{ fontSize: "0.7rem", display: "block" }}>
            {qtd} {qtd === 1 ? "evento" : "eventos"}
          </small>
        )}
      </button>
    );
  }

  return (
    <section className="association-module">
      <div className="section-heading">
        <div>
          <h2>Agenda da Associação (2026–2027)</h2>
          <p className="muted">
            Clique em um dia para consultar ou cadastrar assembleias, festas e avisos.
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <button
            type="button"
            className="secondary"
            onClick={mesAnterior}
            disabled={ano === 2026 && mes === 0}
          >
            Anterior
          </button>
          <strong style={{ textTransform: "capitalize" }}>
            {nomeMes} / {ano}
          </strong>
          <button
            type="button"
            className="secondary"
            onClick={proximoMes}
            disabled={ano === 2027 && mes === 11}
          >
            Próximo
          </button>
        </div>
      </div>

      <div
        className="form-card"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "6px",
          marginBottom: "16px",
        }}
      >
        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((diaSemana) => (
          <div
            key={diaSemana}
            className="muted"
            style={{ textAlign: "center", fontWeight: "600", fontSize: "0.85rem" }}
          >
            {diaSemana}
          </div>
        ))}
        {celulas}
      </div>

      <div className="form-card" style={{ marginBottom: "16px" }}>
        <h3>Novo evento em {diaSelecionado}</h3>
        <form onSubmit={salvarEvento} className="form-grid">
          <label>
            Tipo de evento
            <select
              value={form.tipo}
              onChange={(e) => setForm({ ...form, tipo: e.target.value })}
            >
              <option value="Assembleia Geral">Assembleia Geral</option>
              <option value="Assembleia Extraordinária">Assembleia Extraordinária</option>
              <option value="Festa para Angariar Fundos">Festa para Angariar Fundos</option>
              <option value="Outros">Outros</option>
            </select>
          </label>

          <label>
            Título
            <input
              type="text"
              value={form.titulo}
              onChange={(e) => setForm({ ...form, titulo: e.target.value })}
              placeholder="Ex.: Prestação de contas ou rifa comunitária"
            />
          </label>

          <label>
            Horário
            <input
              type="text"
              value={form.horario}
              onChange={(e) => setForm({ ...form, horario: e.target.value })}
              placeholder="Ex.: 19h30"
            />
          </label>

          <label>
            Local
            <input
              type="text"
              value={form.local}
              onChange={(e) => setForm({ ...form, local: e.target.value })}
              placeholder="Ex.: Salão comunitário Beira Rio"
            />
          </label>

          <label className="span2">
            Descrição / Pauta
            <textarea
              rows="3"
              value={form.descricao}
              onChange={(e) => setForm({ ...form, descricao: e.target.value })}
              placeholder="Detalhes do evento ou pauta da reunião..."
            />
          </label>

          <label style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input
              type="checkbox"
              checked={form.aviso_10_dias}
              onChange={(e) => setForm({ ...form, aviso_10_dias: e.target.checked })}
            />
            Aviso de 10 dias de antecedência
          </label>

          <label style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input
              type="checkbox"
              checked={form.urgente}
              onChange={(e) => setForm({ ...form, urgente: e.target.checked })}
            />
            Marcar como urgente
          </label>

          <div className="span2" style={{ display: "flex", gap: "8px" }}>
            <button type="submit" className="primary" disabled={saving}>
              {saving ? "Salvando..." : "Salvar na agenda"}
            </button>
            <button
              type="button"
              className="secondary"
              onClick={carregarEventos}
              disabled={loading}
            >
              {loading ? "Atualizando..." : "Atualizar agenda"}
            </button>
          </div>
        </form>

        {msg && (
          <p className="notice" style={{ marginTop: "12px" }}>
            {msg}
          </p>
        )}
        {erro && (
          <p className="error" style={{ marginTop: "12px" }}>
            {erro}
          </p>
        )}
      </div>

      <div className="form-card">
        <h3>Eventos no dia {diaSelecionado}</h3>
        {loading ? (
          <p className="muted">Carregando eventos...</p>
        ) : eventosDoDia.length === 0 ? (
          <p className="muted">Nenhum evento cadastrado para esta data.</p>
        ) : (
          <div style={{ display: "grid", gap: "10px", marginTop: "8px" }}>
            {eventosDoDia.map((ev) => (
              <article key={ev.id} className="form-card">
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <strong>{ev.tipo}</strong>
                  <span>
                    {ev.urgente ? "URGENTE" : ""}
                    {ev.urgente && ev.aviso_10_dias ? " • " : ""}
                    {ev.aviso_10_dias ? "Aviso 10 dias" : ""}
                  </span>
                </div>
                <h4 style={{ margin: "6px 0" }}>{ev.titulo}</h4>
                {(ev.horario || ev.local) && (
                  <p className="muted" style={{ margin: "4px 0" }}>
                    {ev.horario ? `Horário: ${ev.horario}` : ""}
                    {ev.horario && ev.local ? " • " : ""}
                    {ev.local ? `Local: ${ev.local}` : ""}
                  </p>
                )}
                {ev.descricao && (
                  <p style={{ whiteSpace: "pre-line", margin: "6px 0" }}>
                    {ev.descricao}
                  </p>
                )}
                <button
                  type="button"
                  className="secondary"
                  style={{ marginTop: "8px" }}
                  onClick={() => excluirEvento(ev.id)}
                >
                  Excluir evento
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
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
  async function updateStatus(id, status, extra = null) {
  const payload = extra ? { status, ...extra } : { status };
  const { error } = await supabase.from("demands").update(payload).eq("id", id);
  if (error) setError(error.message); else load();
}

  async function signOut(){await supabase.auth.signOut();setSession(null);}
  const filtered=useMemo(()=>items.filter(x=>[x.title,x.category,x.location,x.description].join(" ").toLowerCase().includes(search.toLowerCase())),[items,search]);
  if(!configured) return <main className="setup"><img src="/brasao.svg"/><p className="eyebrow">PRIMEIRA CONFIGURAÇÃO</p><h1>Gestão Comunitária Beira Rio</h1><p>O aplicativo está instalado no projeto, mas ainda precisa ser conectado ao seu banco de dados Supabase.</p><ol><li>Crie um projeto no Supabase.</li><li>Copie a URL e a chave pública (anon/publishable).</li><li>Crie o arquivo <code>.env</code> a partir de <code>.env.example</code>.</li><li>Execute o script <code>supabase/schema.sql</code> no SQL Editor.</li></ol><p className="warning">Não coloque a chave service_role no aplicativo. Ela é secreta.</p></main>;
  if(!session) return <Auth onSession={setSession}/>;
  const count=(s)=>items.filter(x=>x.status===s).length;
    async function createQuickDemand(newItem) {
    setError("");
    const { error } = await supabase.from("demands").insert({ ...newItem, created_by: session.user.id });
    if (error) { setError(error.message); return false; }
    await load();
    return true;
    }
  
  
        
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
        <section className="welcome"><div> <div
  className="form-card"
  style={{
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "16px",
    marginBottom: "16px",
  }}
>
  <img
    src="/file_000000004c70820eb0802b6059450cae.png"
    alt="Associação de Moradores Beira Rio - Araucária - PR"
          style={{
        width: "210px",
        height: "auto",
        display: "block",
        flexShrink: 0,
      }}
    />
          
          
  <div style={{ flex: "1 1 220px" }}>
    <p className="eyebrow">ASSOCIAÇÃO DE MORADORES BEIRA RIO</p>
    <h3 style={{ marginTop: "4px" }}>Gestão Comunitária — Araucária - PR</h3>
    <p className="muted">Unidos por uma comunidade ainda melhor!</p>
  </div>
</div>
          <section className="form-card" style={{ marginBottom: "16px" }}>
  <div className="section-heading">
    <div>
      <p className="eyebrow" style={{ margin: 0 }}>
        CONTATOS RÁPIDOS
      </p>
      <h3 style={{ marginTop: "4px", marginBottom: 0 }}>
        Atendimento da Diretoria e Conselho
      </h3>
    </div>
  </div>

  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      marginTop: "12px",
    }}
  >
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
      }}
    >
      <div>
        <strong> Dionei Lima Presidente Executivo da Associação</strong>
        <p className="muted" style={{ margin: "4px 0 0 0" }}>
          (41) 98873-2476 • WhatsApp direto
        </p>
      </div>

      <a
        href="https://wa.me/5541988732476?text=Ol%C3%A1%2C%20Presidente%20Executivo!%20Falo%20pela%20Gest%C3%A3o%20Comunit%C3%A1ria%20Beira%20Rio."
        target="_blank"
        rel="noopener noreferrer"
        className="primary"
        style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
      >
        Abrir WhatsApp
      </a>
    </div>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",ifyContent: "space-between",
        gap: "12px",
      }}
    >
      <div>
        <strong>Vice-Presidente Fernanda</strong>
        <p className="muted" style={{ margin: "4px 0 0 0" }}>
          (47) 8813-1975 • WhatsApp direto
        </p>
      </div>

      <a
        href="https://wa.me/554788131975?text=Ol%C3%A1%2C%20Fernanda!%20Falo%20pela%20Gest%C3%A3o%20Comunit%C3%A1ria%20Beira%20Rio."
        target="_blank"
        rel="noopener noreferrer"
        className="primary"
        style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
      >
        Abrir WhatsApp
      </a>
    </div>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
      }}
    >
      <div>
        <strong>Primeira Secretária Tatiane</strong>
        <p className="muted" style={{ margin: "4px 0 0 0" }}>
          (41) 9965-9712 • WhatsApp direto
        </p>
      </div>

      <a
        href="https://wa.me/554199659712?text=Ol%C3%A1%2C%20Tatiane!%20Falo%20pela%20Gest%C3%A3o%20Comunit%C3%A1ria%20Beira%20Rio."
        target="_blank"
        rel="noopener noreferrer"
        className="primary"
        style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
      >
        Abrir WhatsApp
      </a>
    </div>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
      }}
    >
      <div>
        <strong>Presidente do Conselho Fiscal Rosângela</strong>
        <p className="muted" style={{ margin: "4px 0 0 0" }}>
          (41) 9548-9757 • WhatsApp direto
        </p>
      </div>

      <a
        href="https://wa.me/554195489757?text=Ol%C3%A1%2C%20Ros%C3%A2ngela!%20Falo%20pela%20Gest%C3%A3o%20Comunit%C3%A1ria%20Beira%20Rio."
        target="_blank"
        rel="noopener noreferrer"
        className="primary"
        style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
      >
        Abrir WhatsApp
      </a>
    </div>
  </div>
</section>

 <p className="eyebrow gold">GESTÃO • TRANSPARÊNCIA • CIDADANIA</p><h1>Bem-vindo à sua<br/>central comunitária.</h1><p>Acompanhe solicitações, encaminhamentos e resultados do Beira Rio.</p></div><img src="/brasao.svg"/></section>
        <section className="stats"><Stat icon={<ClipboardList/>} label="Total de demandas" value={items.length}/><Stat icon={<Clock3/>} label="Em acompanhamento" value={items.length-count("Resolvida")}/><Stat icon={<CheckCircle2/>} label="Resolvidas" value={count("Resolvida")}/></section>
        <div className="section-heading"><div><h3>Demandas recentes</h3><p className="muted">Registros da sua gestão</p></div><button className="primary" onClick={()=>{setSection("Demandas");setShowForm(true)}}><Plus size={17}/> Nova demanda</button></div>
        <DemandTable items={items.slice(0,5)} updateStatus={updateStatus}/> 
      </> : section==="Demandas" ? <>
        <div className="section-heading"><div><h3>Acompanhamento de demandas</h3><p className="muted">Cadastre e acompanhe cada solicitação.</p></div><button className="primary" onClick={()=>setShowForm(!showForm)}><Plus size={17}/> Nova demanda</button></div>
        {showForm&&<form className="form-card" onSubmit={addDemand}><h3>Nova demanda</h3><div className="form-grid"><label>Assunto<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Ex.: Bueiro entupido"/></label><label>Categoria<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label>Local<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Rua / bairro"/></label><label>Prioridade<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Normal</option><option>Alta</option><option>Urgente</option></select></label><label className="span2">Descrição<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label></div><div className="actions"><button className="primary">Salvar demanda</button><button type="button" className="secondary" onClick={()=>setShowForm(false)}>Cancelar</button></div></form>}
        <div className="searchbar"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar por assunto, categoria ou local..."/><button onClick={load} title="Atualizar"><RefreshCw size={17}/></button></div>
        <DemandTable items={filtered} updateStatus={updateStatus}/> </>
      :section === "CRAS Tupy" ? <CrasTupyView /> :
       section==="Defesa Civil" ? <DefesaCivilView onNovaOcorrencia={()=>{
        setForm({title:"",category:"Defesa Civil",location:"Beira Rio - Araucária",description:"",status:"Recebida",priority:"Urgente"});
        setSection("Demandas");
        setShowForm(true);
  }} />   
    : section==="Elo Animal" ? (
        <EloAnimal
          items={items.filter(x => x.category === "Proteção animal")}
          onCreateDemand={createQuickDemand}
          updateStatus={updateStatus}
        />
      ) : section === "Associação" ? (
  <AssociacaoView session={session} />
     ) : section === "Ofícios" ? (
        <OficiosView />
      ): section === "Documentos" ? (
  <section className="association-module">
    <div className="section-heading">
      <div>
        <h2>Documentos oficiais</h2>
        <p className="muted">Estatuto Social e atas de assembleia em PDF.</p>
      </div>
    </div>

    <div className="form-card" style={{ marginBottom: "16px" }}>
      <h3>Estatuto Social</h3>
      <p className="muted">Associação de Moradores Comunidade Beira Rio — documento oficial.</p>
      <a
        className="secondary"
        href="/ESTATUTO%20ATUALIZADO.docx"
        download="ESTATUTO ATUALIZADO.docx"
      >
        Baixar Estatuto (.docx)
      </a>
    </div>

    <div className="form-card">
      <h3>Enviar ata em PDF</h3>
      <p className="muted">Selecione o arquivo PDF exportado do Google Docs para adicionar à lista.</p>
      <input
        type="file"
        accept="application/pdf,.pdf"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            const next = [
              {
                id: Date.now(),
                name: file.name,
                date: new Date().toLocaleDateString("pt-BR"),
                dataUrl: reader.result,
              },
              ...(JSON.parse(localStorage.getItem("beira_rio_atas_pdf") || "[]")),
            ];
            localStorage.setItem("beira_rio_atas_pdf", JSON.stringify(next))
            setSection("Documentos");
          };
          reader.readAsDataURL(file);
          e.target.value = "";
        }}
      />
      <div style={{ marginTop: "12px", display: "grid", gap: "8px" }}>
        {JSON.parse(localStorage.getItem("beira_rio_atas_pdf") || "[]").map((ata) => (
          <div key={ata.id} className="notice" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
            <span>
              <strong>{ata.name}</strong> — {ata.date}
            </span>
            <a href={ata.dataUrl} download={ata.name} className="secondary">
              Baixar PDF
            </a>
          </div>
        ))}
      </div>
    </div></section>)
  : section === "Agenda" ? (
    <AgendaCalendario /> )
            : section === "Seja um Associado" ? (
          <SejaAssociadoView session={session} onAbrirDocumentos={() => setSection("Documentos")} />
        )
        
   : <section className="coming">
    
 <div className="coming-icon">{React.createElement(sections.find(s=>s[0]===section)?.[1]||Folder,{size:30})}</div><p className="eyebrow">MÓDULO PLANEJADO</p><h2>{section}</h2><p>Este módulo faz parte da estrutura da Gestão Comunitária Beira Rio e será desenvolvido na próxima etapa. Os dados deste módulo ainda não são cadastrados nesta versão.</p></section>}
      <footer>GESTÃO COMUNITÁRIA BEIRA RIO <span>•</span> Trabalho que se vê, confiança que se sente.</footer>
    </main>
  </div>
   


  
}
function Stat({icon,label,value}){return <article className="stat-card"><div className="stat-icon">{icon}</div><div><strong>{value}</strong><span>{label}</span></div></article>}
function DemandTable({ items, updateStatus }) {
  const [editingId, setEditingId] = React.useState(null);
  const [draft, setDraft] = React.useState({
    status: "",
    os_number: "",
    secretary_response: "",
    next_step: ""
  });

  function openEdit(item) {
    setEditingId(item.id);
    setDraft({
      status: item.status || "Recebida",
      os_number: item.os_number || "",
      secretary_response: item.secretary_response || "",
      next_step: item.next_step || ""
    });
  }

  async function saveEdit(item) {
    await updateStatus(item.id, draft.status, {
      os_number: draft.os_number.trim() || null,
      secretary_response: draft.secretary_response.trim() || null,
      next_step: draft.next_step.trim() || null
    });
    setEditingId(null);
  }

  return (
    <div className="table-card">
      {items.length === 0 ? (
        <p className="empty">Nenhuma demanda cadastrada ainda.</p>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Demanda</th>
                <th>Categoria</th>
                <th>Local</th>
                <th>Situação</th>
                <th>Atualizar</th>
              </tr>
            </thead>
            <tbody>
              {items.map((x) => (
                <React.Fragment key={x.id}>
                  <tr>
                    <td>
                      <b>{x.title}</b>
                      <small>{date(x.created_at)} • {x.priority}</small>
                      {(x.os_number || x.secretary_response || x.next_step) && (
                        <div style={{ marginTop: "6px", fontSize: "12px" }}>
                          {x.os_number && <div><b>OS / Protocolo:</b> {x.os_number}</div>}
                          {x.secretary_response && <div><b>Resposta:</b> {x.secretary_response}</div>}
                          {x.next_step && <div><b>Próximo passo:</b> {x.next_step}</div>}
                        </div>
                      )}
                    </td>
                    <td>{x.category}</td>
                    <td>{x.location || "—"}</td>
                    <td>
                      <span className={`status ${x.status === "Resolvida" ? "done" : x.status === "Em andamento" ? "progress" : ""}`}>
                        {x.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <select value={x.status} onChange={(e) => updateStatus(x.id, e.target.value)}>
                          {statuses.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                        <button type="button" className="text-button" onClick={() => editingId === x.id ? setEditingId(null) : openEdit(x)}>
                          {editingId === x.id ? "Fechar" : "Trâmite / OS"}
                        </button>
                      </div>
                    </td>
                  </tr>
                  {editingId === x.id && (
                    <tr>
                      <td colSpan={5}>
                        <div style={{ display: "grid", gap: "8px", padding: "8px 0" }}>
                          <label>
                            Situação
                            <select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })}>
                              {statuses.map((s) => (
                                <option key={s}>{s}</option>
                              ))}
                            </select>
                          </label>
                          <label>
                            Nº da OS / Protocolo
                            <input
                              type="text"
                              value={draft.os_number}
                              onChange={(e) => setDraft({ ...draft, os_number: e.target.value })}
                              placeholder="Ex.: OS 12345/2026"
                            />
                          </label>
                          <label>
                            Resposta da secretaria
                            <input
                              type="text"
                              value={draft.secretary_response}
                              onChange={(e) => setDraft({ ...draft, secretary_response: e.target.value })}
                              placeholder="O que a secretaria informou ou deixou sem retorno?"
                            />
                          </label>
                          <label>
                            Próximo passo
                            <input
                              type="text"
                              value={draft.next_step}
                              onChange={(e) => setDraft({ ...draft, next_step: e.target.value })}
                              placeholder="Ex.: Cobrar retorno após 10 dias ou levar à Câmara"
                            />
                          </label>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button type="button" className="primary" onClick={() => saveEdit(x)}>
                              Guardar trâmite
                            </button>
                            <button type="button" className="text-button" onClick={() => setEditingId(null)}>
                              Cancelar
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
                                }
function EloAnimal({ ifunctiontems, onCreateDemand, updateStatus }) {
  const [tab, setTab] = useState("whatsapp");
  const [copiedId, setCopiedId] = useState("");

  const [location, setLocation] = useState("");
  const [situation, setSituation] = useState("Atendimento veterinário urgente");
  const [details, setDetails] = useState("");
  const [waNotice, setWaNotice] = useState("");
  const [savingWa, setSavingWa] = useState(false);

  const [faForm, setFaForm] = useState({
    animal: "",
    location: "",
    condition: "",
    procedures: "",
    outcome: "Encaminhado para veterinário (SMMA)",
    attendant: "",
  });
  const [faNotice, setFaNotice] = useState("");
  const [savingFa, setSavingFa] = useState(false);

  const [alertForm, setAlertForm] = useState({
    type: "ANIMAL PERDIDO",
    title: "",
    location: "",
    contact: "",
    description: "",
  });
  const [alertNotice, setAlertNotice] = useState("");
  const [savingAlert, setSavingAlert] = useState(false);

  const activeAlerts = useMemo(
    () => items.filter((x) => x.title?.startsWith("[ALERTA]") && x.status !== "Resolvida"),
    [items]
  );

  const messageText = [
    "Olá! Contato via aplicativo Gestão Comunitária Beira Rio (Elo Animal).",
    `Solicitação: ${situation}`,
    location ? `Localização: ${location}` : "Localização: (informar rua/bairro)",
    details ? `Detalhes: ${details}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_MEIO_AMBIENTE}?text=${encodeURIComponent(messageText)}`;

  const firstAidReportText = [
    "RELATÓRIO DE ATENDIMENTO DE PRIMEIROS SOCORROS — ELO ANIMAL",
    `Data: ${new Date().toLocaleDateString("pt-BR")}`,
    `Animal / Porte: ${faForm.animal || "Não informado"}`,
    `Local do resgate/atendimento: ${faForm.location || "Beira Rio"}`,
    `Condição clínica / Sintomas: ${faForm.condition || "Não informado"}`,
    `Procedimentos realizados: ${faForm.procedures || "Não informado"}`,
    `Encaminhamento / Destino: ${faForm.outcome}`,
    faForm.attendant ? `Responsável pelo atendimento: ${faForm.attendant}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  function copyText(text, key) {
    navigator.clipboard?.writeText(text);
    setCopiedId(key);
    setTimeout(() => setCopiedId(""), 2200);
  }

  async function handleSaveWaDemand() {
    setWaNotice("");
    setSavingWa(true);
    const ok = await onCreateDemand({
      title: `[ACIONAMENTO] ${situation}`,
      category: "Proteção animal",
      location,
      description: details || messageText,
      status: "Recebida",
      priority: situation.toLowerCase().includes("urgente") || situation.toLowerCase().includes("ferido") ? "Urgente" : "Alta",
    });
    setSavingWa(false);
    if (ok) setWaNotice("Acionamento registrado no histórico do Elo Animal.");
  }

  async function handleSaveFirstAid(e) {
    e.preventDefault();
    setFaNotice("");
    setSavingFa(true);
    const ok = await onCreateDemand({
      title: `[PRIMEIROS SOCORROS] ${faForm.animal || "Atendimento animal"}`,
      category: "Proteção animal",
      location: faForm.location,
      description: firstAidReportText,
      status: faForm.outcome.includes("Liberado") ? "Resolvida" : "Em andamento",
      priority: "Alta",
    });
    setSavingFa(false);
    if (ok) {
      setFaNotice("Relatório de primeiros socorros salvo com sucesso!");
      setFaForm({
        animal: "",
        location: "",
        condition: "",
        procedures: "",
        outcome: "Encaminhado para veterinário (SMMA)",
        attendant: "",
      });
    }
  }

  async function handleSaveAlert(e) {
    e.preventDefault();
    setAlertNotice("");
    setSavingAlert(true);
    const fullDesc = [
      alertForm.description,
      alertForm.contact ? `Contato: ${alertForm.contact}` : null,
    ]
      .filter(Boolean)
      .join(" • ");

    const ok = await onCreateDemand({
      title: `[ALERTA] ${alertForm.type}: ${alertForm.title}`,
      category: "Proteção animal",
      location: alertForm.location,
      description: fullDesc,
      status: "Recebida",
      priority: "Urgente",
    });
    setSavingAlert(false);
    if (ok) {
      setAlertNotice("Aviso publicado no Mural de Alertas!");
      setAlertForm({
        type: "ANIMAL PERDIDO",
        title: "",
        location: "",
        contact: "",
        description: "",
      });
    }
  }

  return (
    <section className="elo-wrap">
      <div className="elo-hero">
        <div>
          <p className="eyebrow gold">ELO ANIMAL • PROTEÇÃO E BEM-ESTAR ANIMAL</p>
          <h3>Central de Atendimento e Proteção Animal</h3>
          <p className="muted">
            Acione o veterinário da Secretaria de Meio Ambiente, acesse o protocolo de castração da Prefeitura de Araucária, registre primeiros socorros e publique alertas comunitários.
          </p>
        </div>
        <div className="elo-hero-actions">
          <a
            className="primary elo-wa-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Veterinário (SMMA)
          </a>
          <a
            className="elo-atende-btn"
            href={ATENDE_NET_ARAUCARIA}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={16} /> Cadastro Castração (Atende.Net)
          </a>
        </div>
      </div>

      {activeAlerts.length > 0 && (
        <div className="elo-alerts-banner">
          <div className="elo-alerts-header">
            <AlertTriangle size={20} />
            <strong>MURAL DE AVISOS URGENTES ({activeAlerts.length})</strong>
          </div>
          <div className="elo-alerts-grid">
            {activeAlerts.map((al) => {
              const shareMsg = `🚨 *AVISO ELO ANIMAL - BEIRA RIO* 🚨\n*${al.title.replace("[ALERTA] ", "")}*\n📍 Local: ${al.location || "Beira Rio"}\n📝 ${al.description || ""}\n📅 Data: ${date(al.created_at)}`;
              return (
                <article key={al.id} className="elo-alert-card">
                  <div className="elo-alert-top">
                    <span className="elo-alert-badge">ATENÇÃO</span>
                    <small>{date(al.created_at)}</small>
                  </div>
                  <h4>{al.title.replace("[ALERTA] ", "")}</h4>
                  {al.location && <p className="elo-alert-loc">📍 {al.location}</p>}
                  {al.description && <p className="elo-alert-desc">{al.description}</p>}
                  <div className="elo-alert-actions">
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => copyText(shareMsg, al.id)}
                    >
                      {copiedId === al.id ? <><Check size={14} /> Copiado!</> : <><Copy size={14} /> Copiar p/ WhatsApp</>}
                    </button>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => updateStatus(al.id, "Resolvida")}
                    >
                      Encerrar aviso
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      <div className="elo-tabs">
        <button
          type="button"
          className={tab === "whatsapp" ? "elo-tab active" : "elo-tab"}
          onClick={() => setTab("whatsapp")}
        >
          1. Acionar Veterinário (WhatsApp)
        </button>
        <button
          type="button"
          className={tab === "primeiros-socorros" ? "elo-tab active" : "elo-tab"}
          onClick={() => setTab("primeiros-socorros")}
        >
          <Stethoscope size={16} /> 2. Relatório de Primeiros Socorros
        </button>
        <button
          type="button"
          className={tab === "avisos" ? "elo-tab active" : "elo-tab"}
          onClick={() => setTab("avisos")}
        >
          <AlertTriangle size={16} /> 3. Publicar Aviso (Perdido / Adoção)
        </button>
      </div>

      {tab === "whatsapp" && (
        <div className="form-card">
          <h3>Acionamento Rápido — Secretaria de Meio Ambiente (41) 3614-7483</h3>
          <p className="muted" style={{ marginTop: 4 }}>
            Preencha os dados abaixo para gerar a mensagem pronta para o WhatsApp da equipe veterinária.
          </p>
          <div className="form-grid">
            <label>
              Tipo de acionamento
              <select value={situation} onChange={(e) => setSituation(e.target.value)}>
                <option>Atendimento veterinário urgente</option>
                <option>Animal ferido / atropelado</option>
                <option>Suspeita de maus-tratos</option>
                <option>Animal comunitário / orientação</option>
                <option>Resgate de filhotes / ninhada</option>
              </select>
            </label>
            <label>
              Localização (rua, número ou referência)
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex.: Beira Rio, próximo à praça..."
              />
            </label>
            <label className="span2">
              Observações para o veterinário
              <textarea
                rows="3"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Descreva o porte do animal, estado de saúde ou urgência..."
              />
            </label>
          </div>

          <div className="elo-preview">
            <small>PRÉ-VISUALIZAÇÃO DA MENSAGEM (WHATSAPP: (41) 3614-7483)</small>
            <pre>{messageText}</pre>
          </div>

          <div className="actions">
            <a
              className="primary elo-wa-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir WhatsApp com mensagem
            </a>
            <button type="button" className="secondary" onClick={handleSaveWaDemand} disabled={savingWa}>
              {savingWa ? "Salvando..." : "Salvar no histórico"}
            </button>
          </div>
          {waNotice && <p className="notice" style={{ marginTop: 12 }}>{waNotice}</p>}
        </div>
      )}

      {tab === "primeiros-socorros" && (
        <form className="form-card" onSubmit={handleSaveFirstAid}>
          <h3>Relatório de Atendimento de Primeiros Socorros</h3>
          <p className="muted" style={{ marginTop: 4 }}>
            Documente os atendimentos emergenciais realizados pelo projeto Elo Animal no Beira Rio.
          </p>
          <div className="form-grid">
            <label>
              Animal / Espécie / Porte *
              <input
                required
                value={faForm.animal}
                onChange={(e) => setFaForm({ ...faForm, animal: e.target.value })}
                placeholder="Ex.: Cão sem raça definida, porte médio, pelagem caramelo"
              />
            </label>
            <label>
              Local do resgate / atendimento *
              <input
                required
                value={faForm.location}
                onChange={(e) => setFaForm({ ...faForm, location: e.target.value })}
                placeholder="Rua / ponto de referência"
              />
            </label>
            <label className="span2">
              Condição clínica observada / Sintomas *
              <textarea
                required
                rows="2"
                value={faForm.condition}
                onChange={(e) => setFaForm({ ...faForm, condition: e.target.value })}
                placeholder="Ex.: Ferimento na pata traseira, desidratação, apatia, suspeita de atropelamento..."
              />
            </label>
            <label className="span2">
              Procedimentos de primeiros socorros realizados *
              <textarea
                required
                rows="3"
                value={faForm.procedures}
                onChange={(e) => setFaForm({ ...faForm, procedures: e.target.value })}
                placeholder="Ex.: Contenção segura, limpeza de ferimento, estancamento, hidratação oral..."
              />
            </label>
            <label>
              Encaminhamento / Destino
              <select
                value={faForm.outcome}
                onChange={(e) => setFaForm({ ...faForm, outcome: e.target.value })}
              >
                <option>Encaminhado para veterinário (SMMA)</option>
                <option>Em observação / lar temporário</option>
                <option>Clínica veterinária parceira</option>
                <option>Devolvido ao tutor identificado</option>
                <option>Liberado após estabilização</option>
              </select>
            </label>
            <label>
              Responsável pelo atendimento
              <input
                value={faForm.attendant}
                onChange={(e) => setFaForm({ ...faForm, attendant: e.target.value })}
                placeholder="Nome do voluntário / socorrista"
              />
            </label>
          </div>

          <div className="elo-preview">
            <small>PRÉ-VISUALIZAÇÃO DO RELATÓRIO</small>
            <pre>{firstAidReportText}</pre>
          </div>

          <div className="actions">
            <button type="submit" className="primary" disabled={savingFa}>
              {savingFa ? "Salvando relatório..." : "Salvar relatório no sistema"}
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => copyText(firstAidReportText, "report")}
            >
              {copiedId === "report" ? <><Check size={15} /> Relatório copiado!</> : <><Copy size={15} /> Copiar relatório</>}
            </button>
          </div>
          {faNotice && <p className="notice" style={{ marginTop: 12 }}>{faNotice}</p>}
        </form>
      )}

      {tab === "avisos" && (
        <form className="form-card" onSubmit={handleSaveAlert}>
          <h3>Publicar Aviso no Mural Comunitário</h3>
          <p className="muted" style={{ marginTop: 4 }}>
            O aviso fica destacado no topo da aba Elo Animal com botão rápido para compartilhar nos grupos do bairro.
          </p>
          <div className="form-grid">
            <label>
              Tipo de aviso
              <select
                value={alertForm.type}
                onChange={(e) => setAlertForm({ ...alertForm, type: e.target.value })}
              >
                <option>ANIMAL PERDIDO</option>
                <option>ANIMAL ENCONTRADO</option>
                <option>ADOÇÃO RESPONSÁVEL</option>
                <option>LAR TEMPORÁRIO URGENTE</option>
              </select>
            </label>
            <label>
              Título curto do aviso *
              <input
                required
                value={alertForm.title}
                onChange={(e) => setAlertForm({ ...alertForm, title: e.target.value })}
                placeholder="Ex.: Cachorro preto de coleira azul fugiu"
              />
            </label>
            <label>
              Onde foi visto / Bairro *
              <input
                required
                value={alertForm.location}
                onChange={(e) => setAlertForm({ ...alertForm, location: e.target.value })}
                placeholder="Ex.: Próximo ao mercado / Rua X"
              />
            </label>
            <label>
              Telefone / WhatsApp de contato *
              <input
                required
                value={alertForm.contact}
                onChange={(e) => setAlertForm({ ...alertForm, contact: e.target.value })}
                placeholder="(41) 99999-9999"
              />
            </label>
            <label className="span2">
              Características do animal e detalhes *
              <textarea
                required
                rows="3"
                value={alertForm.description}
                onChange={(e) => setAlertForm({ ...alertForm, description: e.target.value })}
                placeholder="Porte, cor, nome que atende, se usa coleira ou precisa de medicação..."
              />
            </label>
          </div>

          <div className="actions">
            <button type="submit" className="primary" disabled={savingAlert}>
              {savingAlert ? "Publicando..." : "Publicar aviso em destaque"}
            </button>
          </div>
          {alertNotice && <p className="notice" style={{ marginTop: 12 }}>{alertNotice}</p>}
        </form>
      )}

      <div className="section-heading">
        <div>
          <h3>Histórico de Registros — Elo Animal</h3>
          <p className="muted">Acionamentos, relatórios de primeiros socorros e alertas registrados</p>
        </div>
      </div>
      <DemandTable items={items} updateStatus={updateStatus} />
    </section>
  );
  }
        
