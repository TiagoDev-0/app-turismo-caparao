import { Pressable, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, spacing, radius, typography } from "../../theme";

// Seção "Mapa" da Home. Leva à aba /mapa (reaproveita os mesmos dados
// de locais — nenhum endpoint novo).
export default function BotaoMapa() {
  return (
    <View style={styles.container}>
      <View style={styles.textos}>
        <Text style={styles.titulo} accessibilityRole="header">
          Mapa
        </Text>
        <Text style={styles.subtitulo}>Explore os locais próximos</Text>
      </View>

      <Pressable
        onPress={() => router.push("/mapa")}
        accessibilityRole="button"
        accessibilityLabel="Acessar mapa"
        style={({ pressed }) => [styles.botao, pressed && styles.pressionado]}
      >
        <Ionicons name="location" size={16} color={colors.texto.sobreGradiente} />
        <Text style={styles.botaoTexto}>Acessar mapa</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.borda,
  },
  textos: {
    flex: 1,
  },
  titulo: {
    ...typography.titulo3,
    color: colors.texto.sobreGradiente,
  },
  subtitulo: {
    ...typography.legenda,
    color: colors.texto.secundario,
    marginTop: 2,
  },
  botao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borda,
    backgroundColor: colors.superficie,
  },
  botaoTexto: {
    ...typography.corpoNegrito,
    fontSize: 14,
    color: colors.texto.sobreGradiente,
  },
  pressionado: {
    opacity: 0.7,
  },
});
