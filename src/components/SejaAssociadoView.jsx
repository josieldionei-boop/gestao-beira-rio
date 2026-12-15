import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export function SejaAssociadoView({ session, onAbrirDocumentos }) {
  const [formData, setFormData] = useState({
    nome_completo: "",
    cpf: "",
    rg: "",
    data_nascimento: "",
    telefone: "",
    endereco: "",
    categoria: "Efetivo",
    aceite_estatuto: false,
  });

  const [enviando, setEnviando] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [erro, setErro] = useState("");

  const [associados, setAssociados] = useState([]);
  const [carregandoLista, setCarregandoLista] = useState(false);
const EMAIL_DIRETORIA = "josiel.dionei@gmail.com";
const isDiretoria =
  session?.user?.email?.toLowerCase() === EMAIL_DIRETORIA.toLowerCase();
  
  const carregarAssociados = async () => {
    if (!isDiretoria) return;
    setCarregandoLista(true);
    const { data, error } = await supabase
      .from("associados")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setAssociados(data);
    }
    setCarregandoLista(false);
  };

  useEffect(() => {
    if (isDiretoria) {
      carregarAssociados();
    }
  }, [isDiretoria]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");

    if (!formData.aceite_estatuto) {
      setErro("Você precisa ler e aceitar o Estatuto Social para solicitar a filiação.");
      return;
    }

    setEnviando(true);
    const { error } = await supabase.from("associados").insert([
      {
        nome_completo: formData.nome_completo.trim(),
        cpf: formData.cpf.trim() || null,
        rg: formData.rg.trim() || null,
        data_nascimento: formData.data_nascimento ? formData.data_nascimento : null,
        telefone: formData.telefone.trim(),
        endereco: formData.endereco.trim(),
        categoria: formData.categoria || "Efetivo",
        aceite_estatuto: Boolean(formData.aceite_estatuto),
        status: "Pendente",
      },
    ]);
    setEnviando(false);
    

    if (error) {
      console.error(error);
      setErro("Não foi possível enviar sua solicitação. Verifique os dados e tente novamente.");
    } else {
      setSucesso(true);
      if (session) carregarAssociados();
    }
  };

  const aprovarAssociado = async (id) => {
    const { error } = await supabase
      .from("associados")
      .update({ status: "Aprovado", data_aprovacao: new Date().toISOString() })
      .eq("id", id);

    if (!error) {
      carregarAssociados();
    }
  };

  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <div className="card" style={{ padding: "1.25rem" }}>
        <h2 style={{ marginBottom: "0.25rem" }}>Seja um Associado</h2>
        <p className="muted" style={{ fontSize: "0.9rem", marginBottom: "1rem" }}>
          Faça sua solicitação formal de filiação à Associação de Moradores Beira Rio e tenha
          direito a voz e voto nas Assembleias Gerais (Arts. 5º e 7º do Estatuto).
        </p>

        {sucesso ? (
          <div
            style={{
              padding: "1rem",
              borderRadius: "10px",
              background: "#ecfdf5",
              border: "1px solid #6ee7b7",
              color: "#065f46",
            }}
          >
            <strong>Solicitação registrada com sucesso!</strong>
            <p
                    style={{ marginTop: "0.35rem", marginBottom: "0.75rem" }}
            >
              A sua ficha de filiação foi enviada para análise da Diretoria Executiva e encaminhamento à secretaria.
            </p>
            {onAbrirDocumentos && (
              <button
                type="button"
                className="secondary"
                onClick={onAbrirDocumentos}
              >
                Ver Estatuto e Documentos
              </button>
            )}
            <button
              type="button"
              className="text-button"
              style={{ marginLeft: "0.75rem" }}
              onClick={() => setSucesso(false)}
            >
              Enviar nova ficha
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.85rem" }}>
            <label>
              Nome completo *
              <input
                type="text"
                name="nome_completo"
                required
                value={formData?.nome_completo || ""}
                onChange={handleChange}
                placeholder="Ex.: Maria Aparecida Silva"
              />
            </label>

            <label>
              Telefone / WhatsApp *
              <input
                type="tel"
                name="telefone"
                required
                value={formData?.telefone || ""}
                onChange={handleChange}
                placeholder="Ex.: (41) 99999-9999"
              />
            </label>

            <label>
              Endereço (Rua e número / Beira Rio) *
              <input
                type="text"
                name="endereco"
                required
                value={formData?.endereco || ""}
                onChange={handleChange}
                placeholder="Ex.: Rua Beira Rio, 120"
              />
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input
                type="checkbox"
                name="aceite_estatuto"
                checked={Boolean(formData?.aceite_estatuto)}
                onChange={handleChange}
              />
              <span>Li e aceito os termos do Estatuto Social da Associação *</span>
            </label>

            {erro && (
              <p className="notice" style={{ color: "#991b1b" }}>
                {erro}
              </p>
            )}

            <div className="actions">
              <button type="submit" className="primary" disabled={enviando}>
                {enviando ? "A enviar..." : "Enviar solicitação de filiação"}
              </button>
            </div>
          </form>
        )}
      </div>

      {isDiretoria && (
        <div className="card" style={{ padding: "1.25rem" }}>
          <h3 style={{ marginTop: 0, marginBottom: "0.25rem" }}>
            Gestão de Fichas — Diretoria Executiva
          </h3>
          <p className="muted" style={{ fontSize: "0.88rem", marginBottom: "1rem" }}>
            Acompanhe e aprove as solicitações recebidas para encaminhamento à secretaria.
          </p>

          {carregandoLista ? (
            <p className="muted">A carregar fichas...</p>
          ) : associados.length === 0 ? (
            <p className="muted">Nenhuma ficha registada até ao momento.</p>
          ) : (
            <div style={{ display: "grid", gap: "0.75rem" }}>
              {associados.map((item) => (
                <div
                  key={item.id}
                  className="notice"
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <div>
                    <strong>{item.nome_completo || item.nome || "Morador"}</strong>
                    {item.endereco && (
                      <div className="muted" style={{ fontSize: "0.85rem" }}>
                        {item.endereco}
                      </div>
                    )}
                    {item.telefone && (
                      <div className="muted" style={{ fontSize: "0.85rem" }}>
                        WhatsApp: {item.telefone}
                      </div>
                    )}
                    <div style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>
                      Estado: <strong>{item.status || "Pendente"}</strong>
                    </div>
                  </div>

                  {item.status !== "Aprovado" && (
                    <button
                      type="button"
                      className="primary"
                      onClick={() => aprovarAssociado(item.id)}
                    >
                      Aprovar ficha
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SejaAssociadoView;
                      
