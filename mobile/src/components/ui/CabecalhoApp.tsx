import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import Logo from "./Logo";
import { colors, spacing } from "../../theme";

// Topo da Home: logo à esquerda e atalho para os favoritos à direita.
export default function CabecalhoApp() {
  return (
    <View style={styles.container}>
      <Logo />

      <Pressable
        onPress={() => router.push("/favoritos")}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Abrir favoritos"
        style={({ pressed }) => [styles.botao, pressed && styles.pressionado]}
      >
        <Ionicons name="heart-outline" size={26} color={colors.texto.sobreGradiente} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  botao: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  pressionado: {
    opacity: 0.6,
  },
});
