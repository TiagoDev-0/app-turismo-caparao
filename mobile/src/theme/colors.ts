// Paleta "Pedra Menina": azul-marinho profundo + verde-turquesa, seguindo
// a arte de referência do app. Os nomes das chaves foram preservados
// (fundo, superficie, texto.*, primaria...) para que as telas que já
// consumiam o tema herdem o novo visual sem mudanças estruturais.
export const colors = {
  // Fundo das telas (gradiente sutil de cima para baixo).
  gradiente: {
    inicio: "#0E2240",
    fim: "#07111F",
  },

  fundo: "#0A1628",
  superficie: "#112340", // cards, barra de busca, abas
  superficieAlternativa: "#183052", // placeholders, estados pressionados

  texto: {
    primario: "#F3F7FB",
    secundario: "#93A8C2",
    sobreGradiente: "#FFFFFF",
    sobreGradienteSecundario: "rgba(255,255,255,0.72)",
    // Texto escuro para usar SOBRE a cor primária (botões preenchidos).
    sobrePrimaria: "#06182B",
  },

  primaria: "#34D8A0", // verde-menta da marca
  secundaria: "#1FA9A6", // turquesa (fim do gradiente da logo)
  perigo: "#F87171",
  avaliacao: "#F5B544",

  categorias: {
    trilhas: "#4ADE80",
    cachoeiras: "#38BDF8",
    restaurantes: "#FB923C",
    hospedagens: "#A78BFA",
  },

  dificuldade: {
    facil: "#4ADE80",
    moderado: "#FBBF24",
    dificil: "#F87171",
  },

  borda: "rgba(255,255,255,0.10)",

  // Véus escuros aplicados sobre fotos para garantir contraste do texto.
  veu: {
    topo: "rgba(7,17,31,0)",
    base: "rgba(7,17,31,0.88)",
  },
};
