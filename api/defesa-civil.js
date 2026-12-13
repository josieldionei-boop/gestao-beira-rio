export default async function handler(req, res) {
  try {
    const endpoint = "https://" + "apiprevmet3.inmet.gov.br/avisos/ativos";
    const response = await fetch(endpoint);
    const data = await response.json();
    const todos = [...(data.hoje || []), ...(data.futuro || [])];

    const filtrados = todos.filter((alerta) => {
      const estados = (alerta.estados || "").toLowerCase();
      const municipios = (alerta.municipios || "").toLowerCase();
      return estados.includes("paraná") || municipios.includes("araucária");
    });

    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate");
    return res.status(200).json({ alertas: filtrados });
  } catch (error) {
    return res.status(200).json({ alertas: [], erro: "Falha ao consultar alertas" });
  }
}
