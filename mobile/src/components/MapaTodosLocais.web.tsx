import { ScrollView, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Local } from "../types/Local";
import { colors, spacing, radius, typography } from "../theme";

interface Props {
  locais: Local[];
}

// react-native-maps não roda em web (ver MapaLocal.web.tsx). Aqui, em vez
// do mapa, mostramos a lista de locais; cada item abre os detalhes, onde
// há o link para o Google Maps.
export default function MapaTodosLocais({ locais }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.aviso}>
        O mapa interativo está disponível apenas no aplicativo mobile.
      </Text>

      {locais.map((local) => (
        <Pressable
          key={local.id}
          style={({ pressed }) => [styles.item, pressed && styles.pressionado]}
          onPress={() => router.push(`/detalhes/${local.id}`)}
          accessibilityRole="button"
        >
          <Ionicons name="location" size={20} color={colors.primaria} />
          <View style={styles.textos}>
            <Text style={styles.nome}>{local.nome}</Text>
            <Text style={styles.cidade}>{local.cidade}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  aviso: {
    ...typography.legenda,
    color: colors.texto.secundario,
    marginBottom: spacing.xs,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + 4,
    backgroundColor: colors.superficie,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borda,
    padding: spacing.md,
  },
  pressionado: {
    backgroundColor: colors.superficieAlternativa,
  },
  textos: {
    flex: 1,
  },
  nome: {
    ...typography.corpoNegrito,
    color: colors.texto.primario,
  },
  cidade: {
    ...typography.legenda,
    color: colors.texto.secundario,
    marginTop: 2,
  },
});
