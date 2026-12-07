// Fonte padrão do sistema (San Francisco no iOS, Roboto no Android): não
// exige carregar fontes externas e mantém o app leve. Se um dia a marca
// adotar uma família própria, basta carregá-la via `expo-font` e aplicar
// `familia` aqui — nenhuma tela precisa mudar.
export const typography = {
  familia: undefined as string | undefined,

  titulo1: { fontSize: 28, fontWeight: "700" as const, letterSpacing: -0.4 },
  titulo2: { fontSize: 22, fontWeight: "700" as const, letterSpacing: -0.2 },
  titulo3: { fontSize: 18, fontWeight: "700" as const },
  subtitulo: { fontSize: 15, fontWeight: "500" as const },
  corpo: { fontSize: 15, fontWeight: "400" as const },
  corpoNegrito: { fontSize: 15, fontWeight: "600" as const },
  legenda: { fontSize: 13, fontWeight: "400" as const },
  pequeno: { fontSize: 12, fontWeight: "500" as const },
};
