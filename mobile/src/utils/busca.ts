import { Local } from "../types/Local";

// Minúsculas e sem acentos: "caparao" encontra "Caparaó".
function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Busca em memória sobre a lista já carregada (não faz chamada de API).
// Procura no nome, cidade, categoria e descrição, e exige que TODAS as
// palavras digitadas apareçam (ex.: "cachoeira alto" -> Cachoeira Bonita,
// Alto Caparaó).
export function filtrarLocais(locais: Local[], termo: string): Local[] {
  const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
  if (palavras.length === 0) return locais;

  return locais.filter((local) => {
    const alvo = normalizar(
      [local.nome, local.cidade, local.categoria_nome, local.descricao]
        .filter(Boolean)
        .join(" ")
    );
    return palavras.every((palavra) => alvo.includes(palavra));
  });
}
