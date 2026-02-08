export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui", maxWidth: 900, margin: "0 auto" }}>
      <header style={{ marginBottom: 18 }}>
        <h1 style={{ margin: 0 }}>Pegar Delírio</h1>
        <div style={{ opacity: 0.85 }}>um jogo de sintaxe poética</div>

      </header>

      <section style={{ border: "1px solid #ddd", borderRadius: 16, padding: 16 }}>
        <p style={{ marginTop: 0 }}>
          Um jogo para ver o que acontece quando a linguagem gira.
        </p>

        <ol style={{ marginBottom: 16, lineHeight: 1.5 }}>
          <li>Escolha duas perguntas para Sujeito.</li>
          <li>Escolha duas perguntas para Verbo.</li>
          <li>Escolha duas perguntas para Predicado.</li>
          <li>Escreva S1/S2, V1/V2, P1/P2.</li>
          <li>Gire e escreva as frases.</li>
        </ol>

        <a
          href="/jogo"
          style={{
            display: "inline-block",
            padding: "10px 14px",
            borderRadius: 12,
            border: "1px solid #ddd",
            textDecoration: "none",
            color: "inherit",
            background: "#fafafa"
          }}
        >
          Começar o jogo
        </a>
      </section>
    </main>
  );
}
