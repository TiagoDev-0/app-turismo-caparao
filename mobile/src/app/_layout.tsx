import { StyleSheet, View } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { FavoritosProvider } from "../contexts/FavoritosContext";
import { colors, larguraMaximaApp } from "../theme";

// Layout raiz. Todas as telas desenham o próprio cabeçalho.
//
// Estrutura de navegação:
//  - (tabs): Início, Favoritos, Mapa e Configurações (barra inferior).
//    O grupo "(tabs)" não aparece na URL, então as rotas continuam
//    sendo "/", "/favoritos", "/mapa" e "/configuracoes".
//  - Telas empilhadas por cima das abas: categorias, explorar e detalhes.
export default function Layout() {
  return (
    <FavoritosProvider>
      <StatusBar style="light" />

      {/* No navegador, limita a largura para parecer um app móvel. */}
      <View style={styles.fundo}>
        <View style={styles.app}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.fundo },
            }}
          >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="trilhas" />
            <Stack.Screen name="cachoeiras" />
            <Stack.Screen name="restaurantes" />
            <Stack.Screen name="hospedagens" />
            <Stack.Screen name="explorar" />

            {/*
              "detalhes" é um grupo com layout próprio.
            */}
            <Stack.Screen name="detalhes" />
          </Stack>
        </View>
      </View>
    </FavoritosProvider>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: colors.fundo,
  },
  app: {
    flex: 1,
    width: "100%",
    maxWidth: larguraMaximaApp,
    alignSelf: "center",
    backgroundColor: colors.fundo,
  },
});
