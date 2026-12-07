import { Local } from "../types/Local";
import { NomeCategoriaRota } from "../types/Categoria";
import { imagens } from "./imagens";

// ---------------------------------------------------------------------
// DADOS DE DEMONSTRAÇÃO (fallback quando a API/banco não está disponível)
//
// - Conteúdo ilustrativo: nomes de pousadas e restaurantes são FICTÍCIOS
//   e as coordenadas são aproximadas. Não representam dados oficiais.
// - Os ids começam em 9001 para nunca colidir com os ids do MySQL.
// - Todo registro tem `demo: true`, o que permite à UI sinalizar o modo
//   demonstração e ao app distinguir dado mockado de dado real.
// - O formato é exatamente o `Local` retornado pela API: quando o backend
//   voltar, nenhuma tela precisa mudar (ver services/locaisComFallback.ts).
// ---------------------------------------------------------------------

// Espelha backend/constants/categorias.js — manter em sincronia.
export const CATEGORIA_ID: Record<NomeCategoriaRota, number> = {
  trilhas: 1,
  cachoeiras: 2,
  restaurantes: 3,
  hospedagens: 4,
};

const NOME_CATEGORIA: Record<number, string> = {
  1: "Trilhas",
  2: "Cachoeiras",
  3: "Restaurantes",
  4: "Hospedagens",
};

type LocalDemo = Omit<Local, "demo" | "categoria_nome" | "imagem">;

const base: LocalDemo[] = [
  {
    id: 9001,
    nome: "Pico da Bandeira",
    cidade: "Alto Caparaó, MG",
    descricao:
      "Um dos pontos mais altos do Brasil, no Parque Nacional do Caparaó. A subida é longa e exige preparo, mas recompensa com o nascer do sol acima de um mar de nuvens. Saia de madrugada, leve agasalho e água suficiente.",
    avaliacao: 4.9,
    latitude: -20.4333,
    longitude: -41.8,
    categoria_id: CATEGORIA_ID.trilhas,
    dificuldade: "dificil",
    duracao_minutos: 480,
    imagemLocal: imagens.picoDaBandeira,
  },
  {
    id: 9002,
    nome: "Pedra Menina",
    cidade: "Dores do Rio Preto, ES",
    descricao:
      "Monólito de granito que domina a paisagem do Caparaó capixaba. O visual do alto, com a serra ao redor, é um dos cartões-postais da região. Vale ir pela manhã, quando o tempo costuma estar mais aberto.",
    avaliacao: 4.8,
    latitude: -20.6,
    longitude: -41.85,
    categoria_id: CATEGORIA_ID.trilhas,
    dificuldade: "moderado",
    duracao_minutos: 240,
    imagemLocal: imagens.pedraMenina,
  },
  {
    id: 9003,
    nome: "Trilha do Vale Verde",
    cidade: "Alto Caparaó, MG",
    descricao:
      "Caminhada leve entre mata, riachos e pastos de altitude. Boa opção para quem quer conhecer o Caparaó sem enfrentar subidas pesadas, inclusive com crianças.",
    avaliacao: 4.5,
    latitude: -20.43,
    longitude: -41.88,
    categoria_id: CATEGORIA_ID.trilhas,
    dificuldade: "facil",
    duracao_minutos: 90,
    imagemLocal: imagens.picoDaBandeira,
  },
  {
    id: 9004,
    nome: "Cachoeira Bonita",
    cidade: "Alto Caparaó, MG",
    descricao:
      "Queda d'água cercada por pedras e vegetação, com poço de água fria para um mergulho nos dias quentes. O acesso é curto e bem sinalizado.",
    avaliacao: 4.7,
    latitude: -20.44,
    longitude: -41.86,
    categoria_id: CATEGORIA_ID.cachoeiras,
    dificuldade: "facil",
    duracao_minutos: 60,
    imagemLocal: imagens.cachoeiraBonita,
  },
  {
    id: 9005,
    nome: "Cachoeira do Pé da Serra",
    cidade: "Dores do Rio Preto, ES",
    descricao:
      "Cachoeira de águas cristalinas ao pé da serra, ótima para piquenique e fotos. Leve calçado com aderência: as pedras ao redor ficam escorregadias.",
    avaliacao: 4.4,
    latitude: -20.68,
    longitude: -41.84,
    categoria_id: CATEGORIA_ID.cachoeiras,
    dificuldade: "moderado",
    duracao_minutos: 120,
    imagemLocal: imagens.cachoeiraBonita,
  },
  {
    id: 9006,
    nome: "Pousada Vale das Nuvens",
    cidade: "Alto Caparaó, MG",
    descricao:
      "Chalés de madeira com varanda, café da manhã mineiro e vista para as montanhas. Ideal para quem quer sair cedo para o parque e voltar para uma noite tranquila.",
    avaliacao: 4.6,
    latitude: -20.435,
    longitude: -41.875,
    categoria_id: CATEGORIA_ID.hospedagens,
    imagemLocal: imagens.pousada,
  },
  {
    id: 9007,
    nome: "Chalés Mirante da Serra",
    cidade: "Dores do Rio Preto, ES",
    descricao:
      "Chalés aconchegantes entre árvores e jardins, com lareira e área de churrasco. Boa estrutura para grupos pequenos e famílias.",
    avaliacao: 4.5,
    latitude: -20.69,
    longitude: -41.83,
    categoria_id: CATEGORIA_ID.hospedagens,
    imagemLocal: imagens.pousada,
  },
  {
    id: 9008,
    nome: "Restaurante Sabor da Serra",
    cidade: "Alto Caparaó, MG",
    descricao:
      "Comida mineira no fogão a lenha, com pratos fartos e ingredientes da região. Peça o feijão tropeiro e termine com doce caseiro e café coado.",
    avaliacao: 4.6,
    latitude: -20.431,
    longitude: -41.877,
    categoria_id: CATEGORIA_ID.restaurantes,
    imagemLocal: imagens.restaurante,
  },
  {
    id: 9009,
    nome: "Café da Roça",
    cidade: "Alto Caparaó, MG",
    descricao:
      "Café da região em grãos de altitude, bolos, pães de queijo e quitandas servidos em ambiente simples e acolhedor. Boa parada antes ou depois das trilhas.",
    avaliacao: 4.4,
    latitude: -20.4325,
    longitude: -41.8785,
    categoria_id: CATEGORIA_ID.restaurantes,
    imagemLocal: imagens.restaurante,
  },
];

export const LOCAIS_DEMO: Local[] = base.map((local) => ({
  ...local,
  imagem: "",
  categoria_nome: NOME_CATEGORIA[local.categoria_id ?? 0],
  demo: true,
}));
