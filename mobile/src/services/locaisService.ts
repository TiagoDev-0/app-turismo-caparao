import api from "./api";
import { Local } from "../types/Local";
import { Categoria, NomeCategoriaRota } from "../types/Categoria";

// Camada de serviço do frontend: centraliza TODAS as chamadas HTTP
// relacionadas a locais/categorias, já tipadas. As telas não fazem
// mais `api.get(...)` diretamente — elas chamam estas funções.
// Isso facilita, por exemplo, trocar de Axios para outra lib no futuro
// sem precisar tocar em nenhuma tela.
//
// `opcoes.timeout` (ms) é opcional e sobrescreve o timeout padrão de
// services/api.ts apenas naquela chamada.

interface OpcoesRequisicao {
  timeout?: number;
}

export async function buscarLocais(opcoes?: OpcoesRequisicao): Promise<Local[]> {
  const { data } = await api.get<Local[]>("/locais", opcoes);
  return data;
}

export async function buscarLocaisPorCategoria(
  nomeRota: NomeCategoriaRota,
  opcoes?: OpcoesRequisicao
): Promise<Local[]> {
  const { data } = await api.get<Local[]>(`/locais/${nomeRota}`, opcoes);
  return data;
}

export async function buscarLocalPorId(
  id: string | number,
  opcoes?: OpcoesRequisicao
): Promise<Local> {
  const { data } = await api.get<Local>(`/locais/${id}`, opcoes);
  return data;
}

export async function buscarCategorias(
  opcoes?: OpcoesRequisicao
): Promise<Categoria[]> {
  const { data } = await api.get<Categoria[]>("/locais/categorias", opcoes);
  return data;
}
