import {
  buscarLocais,
  buscarLocaisPorCategoria,
  buscarLocalPorId,
} from "./locaisService";
import { Local } from "../types/Local";
import { NomeCategoriaRota } from "../types/Categoria";
import { CATEGORIA_ID, LOCAIS_DEMO } from "../data/locaisDemo";

// Camada de resiliência sobre locaisService: tenta a API real e, SOMENTE
// se ela falhar (backend desligado, sem rede, banco fora do ar, timeout),
// devolve os dados de demonstração de src/data/locaisDemo.ts.
//
// Pontos importantes:
// - Dados reais e demo nunca se misturam: ou a API respondeu, ou tudo é
//   demo. Cada registro demo carrega `demo: true`.
// - Uma resposta válida da API (mesmo lista vazia) NÃO aciona o fallback:
//   "banco vazio" é um estado real, não uma falha de conexão.
// - Depois de uma falha, a API fica "em quarentena" por alguns segundos
//   para as próximas telas não esperarem o timeout de novo.

const TIMEOUT_MS = 4000;
const QUARENTENA_MS = 60_000;

let ultimaFalhaEm = 0;

// Permite ao usuário forçar uma nova tentativa na API (ex.: "Atualizar").
export function reiniciarConexao(): void {
  ultimaFalhaEm = 0;
}

function apiEmQuarentena(): boolean {
  return Date.now() - ultimaFalhaEm < QUARENTENA_MS;
}

async function comFallback<T>(
  chamarApi: () => Promise<T>,
  obterDemo: () => T
): Promise<T> {
  if (apiEmQuarentena()) return obterDemo();

  try {
    return await chamarApi();
  } catch (error) {
    ultimaFalhaEm = Date.now();
    if (__DEV__) {
      console.warn("API indisponível — usando dados de demonstração.", error);
    }
    return obterDemo();
  }
}

export function buscarLocaisComFallback(): Promise<Local[]> {
  return comFallback(
    () => buscarLocais({ timeout: TIMEOUT_MS }),
    () => LOCAIS_DEMO
  );
}

export function buscarLocaisPorCategoriaComFallback(
  nomeRota: NomeCategoriaRota
): Promise<Local[]> {
  return comFallback(
    () => buscarLocaisPorCategoria(nomeRota, { timeout: TIMEOUT_MS }),
    () => LOCAIS_DEMO.filter((l) => l.categoria_id === CATEGORIA_ID[nomeRota])
  );
}

// Detalhe: se a API falhar OU não conhecer o id (ex.: favorito salvo
// enquanto o app estava em modo demo), tenta o registro demo equivalente.
// Se também não existir lá, repassa o erro original para a tela tratar.
export async function buscarLocalPorIdComFallback(
  id: string | number
): Promise<Local> {
  const demo = LOCAIS_DEMO.find((l) => String(l.id) === String(id));

  if (apiEmQuarentena() && demo) return demo;

  try {
    return await buscarLocalPorId(id, { timeout: TIMEOUT_MS });
  } catch (error) {
    if (demo) {
      ultimaFalhaEm = Date.now();
      return demo;
    }
    throw error;
  }
}
