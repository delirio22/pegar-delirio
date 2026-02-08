export function getJogadorId(): string {
  const key = "pegar-delirio:jogador";
  let id = localStorage.getItem(key);

  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }

  return id;
}
