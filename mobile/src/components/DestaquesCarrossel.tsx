import { useState } from "react";
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import CardDestaque from "./CardDestaque";
import { Local } from "../types/Local";
import { colors, larguraMaximaApp, radius, spacing } from "../theme";

interface Props {
  locais: Local[];
}

const ESPACO_ENTRE_CARDS = spacing.sm + 4;
// Parte do próximo card que fica visível, indicando que dá para deslizar.
const ESPIADA = spacing.md;

// Carrossel horizontal de atrativos em destaque, com "snap" por card e
// indicador de página (pontos).
export default function DestaquesCarrossel({ locais }: Props) {
  const { width } = useWindowDimensions();
  const [indice, setIndice] = useState(0);

  const larguraApp = Math.min(width, larguraMaximaApp);
  const larguraCard = larguraApp - spacing.md * 2 - ESPIADA;
  const passo = larguraCard + ESPACO_ENTRE_CARDS;

  function aoFinalizarRolagem(evento: NativeSyntheticEvent<NativeScrollEvent>) {
    const novo = Math.round(evento.nativeEvent.contentOffset.x / passo);
    setIndice(Math.min(Math.max(novo, 0), locais.length - 1));
  }

  if (locais.length === 0) return null;

  return (
    <View>
      <FlatList
        data={locais}
        horizontal
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <CardDestaque local={item} largura={larguraCard} />}
        ItemSeparatorComponent={() => <View style={{ width: ESPACO_ENTRE_CARDS }} />}
        contentContainerStyle={styles.conteudo}
        snapToInterval={passo}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={aoFinalizarRolagem}
        accessibilityLabel="Atrativos em destaque"
      />

      {locais.length > 1 && (
        <View style={styles.pontos} accessibilityElementsHidden importantForAccessibility="no">
          {locais.map((local, i) => (
            <View
              key={local.id}
              style={[styles.ponto, i === indice && styles.pontoAtivo]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  conteudo: {
    paddingHorizontal: spacing.md,
  },
  pontos: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: spacing.sm + 4,
  },
  ponto: {
    width: 7,
    height: 7,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.28)",
  },
  pontoAtivo: {
    backgroundColor: colors.primaria,
  },
});
