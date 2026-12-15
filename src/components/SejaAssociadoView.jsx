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

  const carregarAssociados = async () => {
    if (!session) return;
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
    if (session) {
      carregarAssociados();
    }
  }, [session]);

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
        ...formData,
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
      
