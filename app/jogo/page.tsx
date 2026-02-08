"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";


type Eixo = "S" | "V" | "P";

type Carta = {
  id: string;
  texto: string;
  dica?: string;
};

const cartasPorEixo: Record<Eixo, Carta[]> = {
  S: [
    { id: "s1", texto: "O que é azul?" },
    { id: "s2", texto: "O que aparece quando ninguém pede?" },
    { id: "s3", texto: "O que se move sem pernas?" },
    { id: "s4", texto: "Quem navega o mar?" },
    { id: "s5", texto: "O que é rosa depois do azul?" },
    { id: "s6", texto: "O que sobra depois do susto?" },
    { id: "s7", texto: "O que volta sem endereço?" },
    { id: "s8", texto: "O que cabe numa concha?" },
    { id: "s9", texto: "O que é uma imagem que se reproduz infinitamente?" }
  ],
  V: [
    {
      id: "v1",
      texto: "Como passar por baixo sem tocar?",
      dica: "Responda com locução + modo/limite. Ex.: “inclinar-se sem tocar”, “agachar de costas”."
    },
    {
      id: "v2",
      texto: "Como atravessar um rio num dia frio?",
      dica: "Procure condição, intensidade, limite. Ex.: “atravessar tremendo”, “atravessar sem perder o fôlego”."
    },
    {
      id: "v3",
      texto: "Como atravessar a rua sem sinal?",
      dica: "Modo e atenção. Ex.: “atravessar ouvindo”, “atravessar contando passos”."
    },
    {
      id: "v4",
      texto: "Como encontrar amoras em plantação de laranja?",
      dica: "Ação + estratégia sensorial. Ex.: “procurar pela sombra”, “farejar a doçura”."
    },
    {
      id: "v5",
      texto: "Como fazer a dança do passinho?",
      dica: "Corpo e ritmo. Ex.: “deslizar em câmera lenta”, “quebrar o joelho rindo”."
    },
    {
      id: "v6",
      texto: "Como ouvir o mar numa concha?",
      dica: "Ação mínima. Ex.: “encostar o ouvido”, “silenciar por dentro”."
    },
    {
      id: "v7",
      texto: "Como cantar pro vento com a janela do carro aberta?",
      dica: "Condição física. Ex.: “cantar mastigando o vento”, “cantar com a boca cheia de ar”."
    },
    {
      id: "v8",
      texto: "Como pegar a manga mais alta da mangueira?",
      dica: "Técnica e improviso. Ex.: “esticar até doer”, “inventar um gancho”."
    },
    {
      id: "v9",
      texto: "Como construir uma cabana de lençol?",
      dica: "Ação + material. Ex.: “amarrar sem nó”, “prender com peso”."
    }
  ],
  P: [
    { id: "p1", texto: "Complete: silêncio provoca ________." },
    { id: "p2", texto: "Complete: açúcar ________." },
    { id: "p3", texto: "Complete: sou transparente, diluído, quando ________." },
    { id: "p4", texto: "Complete: repetir, repetir, repetir, até ficar ________." },
    { id: "p5", texto: "Complete: uma gota de água pode ________." },
    { id: "p6", texto: "Complete: uma gota de água impura pode ________." },
    { id: "p7", texto: "Complete: se me canso, ________." },
    { id: "p8", texto: "Complete: música ocupa ________." },
    { id: "p9", texto: "Complete: movimento frequente ________." }
  ]
};

const tituloPorEixo: Record<Eixo, string> = {
  S: "Sujeito",
  V: "Verbo",
  P: "Predicado"
};

function proximoEixo(e: Eixo): Eixo | null {
  if (e === "S") return "V";
  if (e === "V") return "P";
  return null;
}

export default function Jogo() {
  const [eixo, setEixo] = useState<Eixo>("S");
  const router = useRouter();

  const [selS, setSelS] = useState<string[]>([]);
  const [selV, setSelV] = useState<string[]>([]);
  const [selP, setSelP] = useState<string[]>([]);

  const [respS, setRespS] = useState<Record<string, string>>({});
  const [respV, setRespV] = useState<Record<string, string>>({});
  const [respP, setRespP] = useState<Record<string, string>>({});

  const cartas = useMemo(() => cartasPorEixo[eixo], [eixo]);

  const selecionados = eixo === "S" ? selS : eixo === "V" ? selV : selP;
  const setSelecionados = eixo === "S" ? setSelS : eixo === "V" ? setSelV : setSelP;

  const respostas = eixo === "S" ? respS : eixo === "V" ? respV : respP;
  const setRespostas = eixo === "S" ? setRespS : eixo === "V" ? setRespV : setRespP;

  const S1 = selS[0] ? (respS[selS[0]] ?? "").trim() : "";
  const S2 = selS[1] ? (respS[selS[1]] ?? "").trim() : "";
  const V1 = selV[0] ? (respV[selV[0]] ?? "").trim() : "";
  const V2 = selV[1] ? (respV[selV[1]] ?? "").trim() : "";
  const P1 = selP[0] ? (respP[selP[0]] ?? "").trim() : "";
  const P2 = selP[1] ? (respP[selP[1]] ?? "").trim() : "";

function toggleCarta(id: string) {
  setSelecionados((prev) => {
    const ja = prev.includes(id);
    if (ja) return prev.filter((x) => x !== id);
    if (prev.length >= 2) return prev;
    return [...prev, id];
  });
}



  const faltando = selecionados.filter((id) => !(respostas[id] && respostas[id].trim().length > 0));
  const podeAvancar = selecionados.length === 2 && faltando.length === 0;

  function avancar() {
    const prox = proximoEixo(eixo);
    if (!prox) return;
    setEixo(prox);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const dicaEixo =
    eixo === "V"
      ? "Verbo aqui é ação com modo/limite: locução verbal, advérbio, condição. Ex.: “inclinar-se sem tocar”, “atravessar tremendo”, “cantar com a boca cheia de vento”."
      : eixo === "S"
        ? "Sujeito pode ser simples ou composto. Pode ser coisa, pessoa, imagem, bicho, hipótese. Quanto mais concreto e estranho, melhor."
        : "Predicado é consequência, estado, efeito sensorial, mudança. Evite explicar. Escreva como quem mostra uma cena.";
function irParaResultado() {
  // garante 2 por eixo
  if (selS.length !== 2 || selV.length !== 2 || selP.length !== 2) return;

const S1 = selS[0] ? (respS[selS[0]] ?? "").trim() : "";
const S2 = selS[1] ? (respS[selS[1]] ?? "").trim() : "";
const V1 = selV[0] ? (respV[selV[0]] ?? "").trim() : "";
const V2 = selV[1] ? (respV[selV[1]] ?? "").trim() : "";
const P1 = selP[0] ? (respP[selP[0]] ?? "").trim() : "";
const P2 = selP[1] ? (respP[selP[1]] ?? "").trim() : "";


  const payload = {
    version: 1,
    createdAt: new Date().toISOString(),
    terms: { S1, S2, V1, V2, P1, P2 },
    sentences: {}
  };

  localStorage.setItem("pegar-delirio:resultado", JSON.stringify(payload));
  router.push("/resultado");
}

  return (
    <main style={{ padding: 24, fontFamily: "system-ui", maxWidth: 980, margin: "0 auto" }}>
      <header style={{ marginBottom: 14, display: "flex", justifyContent: "space-between", gap: 12 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>Pegar Delírio</div>
          <div style={{ opacity: 0.85 }}>Eixo atual: {tituloPorEixo[eixo]} (escolha 2)</div>
        </div>
        <a href="/" style={{ textDecoration: "none", color: "inherit", opacity: 0.8 }}>
          voltar
        </a>
      </header>

      <section
        style={{
          border: "1px solid #ddd",
          borderRadius: 14,
          padding: 14,
          background: "#fafafa",
          marginBottom: 14
        }}
      >
        <div style={{ marginBottom: 10, opacity: 0.9 }}>{dicaEixo}</div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
          {[0, 1].map((slot) => {
            const id = selecionados[slot];
            const texto = id ? respostas[id] ?? "" : "";
            return (
              <div
                key={slot}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: 12,
                  padding: 12,
                  minHeight: 76,
                  background: "white"
                }}
              >
                <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 8 }}>
                  {tituloPorEixo[eixo]} {slot + 1}
                </div>
                {id ? (
                  <input
                    value={texto}
                    onChange={(ev) => setRespostas((r) => ({ ...r, [id]: ev.target.value }))}
                    placeholder="Digite sua resposta aqui"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 10,
                      border: "1px solid #ddd",
                      outline: "none"
                    }}
                  />
                ) : (
                  <div style={{ opacity: 0.7 }}>Clique em uma carta abaixo para preencher este slot.</div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 12, opacity: 0.75 }}>
            Selecionadas: {selecionados.length}/2
            {faltando.length > 0 ? ` · faltam respostas em ${faltando.length}` : ""}
          </div>

          <button
  onClick={eixo === "P" ? irParaResultado : avancar}
  disabled={!podeAvancar}
  style={{
    padding: "10px 14px",
    borderRadius: 12,
    border: "1px solid #ddd",
    background: podeAvancar ? "white" : "#f1f1f1",
    cursor: podeAvancar ? "pointer" : "not-allowed"
  }}
>
  {eixo === "P" ? "Ver resultado" : "Próximo"}
</button>


        </div>
      </section>
{/* MATRIZ (inscrição espacial, sem animação) */}
 <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12
        }}
      >
        {cartas.map((c) => {
          const ativo = selecionados.includes(c.id);
          return (
            <button
              key={c.id}
              onClick={() => toggleCarta(c.id)}
              style={{
                border: "1px solid #ddd",
                borderRadius: 12,
                padding: 12,
                minHeight: 96,
                textAlign: "left",
                background: ativo ? "#fff" : "#fafafa",
                cursor: "pointer"
              }}
            >
              <div style={{ fontSize: 14, lineHeight: 1.25 }}>{c.texto}</div>
              {c.dica ? <div style={{ marginTop: 8, fontSize: 12, opacity: 0.7 }}>{c.dica}</div> : null}
              <div style={{ marginTop: 10, fontSize: 12, opacity: 0.7 }}>
                {ativo ? "selecionada" : "clique para selecionar"}
              </div>
            </button>
          );
        })}
      </section>
<section
  style={{
    marginTop: 32,
    padding: 24,
    border: "1px solid #ddd",
    borderRadius: 18,
    background: "#fafafa"
  }}
>
  <div style={{ marginBottom: 12, fontSize: 14, opacity: 0.8 }}>
    Matriz
  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gridTemplateRows: "repeat(3, 1fr)",
      gap: 8,
      position: "relative"
    }}
  >
    {[
  S1, V1, P1,
  S2, V2, P2,
  S1, V2, P2
].map((txt, i) => (
      <div
        key={i}
        style={{
          minHeight: 64,
          border: "1px solid #e0e0e0",
          borderRadius: 10,
          padding: 8,
          fontSize: 14,
          lineHeight: 1.25,
          background: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          opacity: txt ? 1 : 0.35
        }}
      >
        {txt || "—"}
      </div>
    ))}
  </div>
</section>

     
    </main>
  );
}
