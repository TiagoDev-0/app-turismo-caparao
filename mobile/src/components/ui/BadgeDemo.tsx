import { Pressable, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, radius, spacing, typography } from "../../theme";

// Aviso discreto de que o conteúdo exibido é de demonstração (a API não
// respondeu). É a transparência exigida: o app não finge estar conectado.
// Toque abre Configurações, onde dá para tentar reconectar.
export default function BadgeDemo() {
  return (
    <Pressable
      onPress={() => router.push("/configuracoes")}
      accessibilityRole="button"
      accessibilityLabel="Modo demonstração: dados ilustrativos. Abrir configurações"
      style={({ pressed }) => [styles.container, pressed && styles.pressionado]}
    >
      <Ionicons name="information-circle-outline" size={16} color={colors.primaria} />
      <Text style={styles.texto}>Modo demonstração · dados ilustrativos</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    paddingVertical: 6,
    paddingHorizontal: spacing.sm + 4,
    borderRadius: radius.pill,
    backgroundColor: "rgba(52,216,160,0.10)",
    borderWidth: 1,
    borderColor: "rgba(52,216,160,0.30)",
  },
  texto: {
    ...typography.pequeno,
    color: colors.primaria,
  },
  pressionado: {
    opacity: 0.7,
  },
});
