import { View, Text, StyleSheet } from "react-native";
import BotaoVoltar from "./BotaoVoltar";
import { colors, spacing, typography } from "../../theme";

interface Props {
  titulo: string;
  subtitulo?: string;
  // Sem `aoVoltar` (telas das abas) o botão de voltar não é exibido.
  aoVoltar?: () => void;
}

// Título de seção usado nas telas de categoria e nas telas das abas.
export default function CabecalhoSecao({ titulo, subtitulo, aoVoltar }: Props) {
  return (
    <View style={styles.container}>
      {aoVoltar && <BotaoVoltar aoPressionar={aoVoltar} />}
      <View style={styles.textos}>
        <Text style={styles.titulo} accessibilityRole="header">
          {titulo}
        </Text>
        {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  textos: {
    flex: 1,
  },
  titulo: {
    ...typography.titulo2,
    color: colors.texto.sobreGradiente,
  },
  subtitulo: {
    ...typography.legenda,
    color: colors.texto.secundario,
    marginTop: 2,
  },
});
