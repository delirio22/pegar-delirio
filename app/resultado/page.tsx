"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getJogadorId } from "@/lib/jogador";

type Resultado = {
  version: number;
  createdAt: string;
  terms: {
    S1: string;
    S2: string;
    V1: string;
    V2: string;
    P1: string;
    P2: string;
  };
};

export default function Resultado() {
  const [data, setData] = useState<Resultado | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("pegar-delirio:resultado");
    if (raw) setData(JSON.parse(raw));
  }, []);

  async function garantirJogador() {
    const jogadorId = getJogadorId();

    await supabase
      .from("jogadores")
      .insert({ id: jogadorId })
      .select()
      .single();

    return jogadorId;
  }

  async function salvarPartida() {
    if (!data) return;

    const jogadorId = await garantirJogador();
    const { S1, S2, V1, V2, P1, P2 } = data.terms;

    const { data: partida, error } = await supabase
      .from("partidas")
      .insert({
        jogador_id: jogadorId,
        s1: S1,
        s2: S2,
        v1: V1,
        v2: V2,
        p1: P1,
        p2: P2
      })
      .select()
      .single();

    if (error) {
      console.error(error);
      alert("Erro ao salvar partida");
      return;
    }

    await supabase.from("frases").insert([
      { partida_id: partida.id, texto: `${S1} ${V1} ${P1}.` },
      { partida_id: partida.id, texto: `${S2} ${V2} ${P2}.` },
      { partida_id: partida.id, texto: `${S1} ${V2} ${P2}.` }
    ]);

    alert("Delírio salvo 🌊");
  }

  if (!data) {
    return <main style={{ padding: 24 }}>Nenhum resultado encontrado.</main>;
  }

  const { S1, S2, V1, V2, P1, P2 } = data.terms;

  return (
    <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h2>Pegar Delírio</h2>

      <section style={{ marginTop: 24 }}>
        <h3>Termos</h3>
        <ul>
          <li><strong>S1</strong>: {S1}</li>
          <li><strong>S2</strong>: {S2}</li>
          <li><strong>V1</strong>: {V1}</li>
          <li><strong>V2</strong>: {V2}</li>
          <li><strong>P1</strong>: {P1}</li>
          <li><strong>P2</strong>: {P2}</li>
        </ul>
      </section>

      <section style={{ marginTop: 32 }}>
        <h3>Frases possíveis</h3>
        <p>{S1} {V1} {P1}.</p>
        <p>{S2} {V2} {P2}.</p>
        <p>{S1} {V2} {P2}.</p>
      </section>

      <button
        onClick={salvarPartida}
        style={{
          marginTop: 32,
          padding: "12px 18px",
          borderRadius: 12,
          border: "1px solid #ddd",
          cursor: "pointer"
        }}
      >
        Salvar em Meus Delírios
      </button>
    </main>
  );
}
