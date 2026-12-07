import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../../theme";

interface Props {
  aoPressionar: () => void;
  sobreImagem?: boolean;
}

// Reutilizado em duas situações: botão de voltar nas telas de categoria
// e botão flutuante sobre a foto grande da tela de detalhes.
export default function BotaoVoltar({ aoPressionar, sobreImagem = false }: Props) {
  return (
    <Pressable
      onPress={aoPressionar}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Voltar"
      style={({ pressed }) => [
        styles.base,
        sobreImagem ? styles.sobreImagem : styles.simples,
        pressed && styles.pressionado,
      ]}
    >
      <Ionicons name="arrow-back" size={20} color={colors.texto.sobreGradiente} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  simples: {
    backgroundColor: colors.superficie,
    borderWidth: 1,
    borderColor: colors.borda,
  },
  sobreImagem: {
    backgroundColor: "rgba(7,17,31,0.55)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  pressionado: {
    opacity: 0.7,
  },
});
