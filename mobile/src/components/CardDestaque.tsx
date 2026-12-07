import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Local } from "../types/Local";
import { fonteImagem } from "../utils/imagem";
import { colors, radius, shadowCard, spacing, typography } from "../theme";

interface Props {
  local: Local;
  largura: number;
}

// Card grande do carrossel de destaques da Home: foto, categoria,
// nome do atrativo e botão de acesso aos detalhes.
export default function CardDestaque({ local, largura }: Props) {
  const fonte = fonteImagem(local);

  function abrirDetalhes() {
    if (!local?.id) return;
    router.push(`/detalhes/${local.id}`);
  }

  return (
    <Pressable
      onPress={abrirDetalhes}
      accessibilityRole="button"
      accessibilityLabel={`${local.nome}, ${local.cidade}. Ver detalhes`}
      style={({ pressed }) => [
        styles.container,
        shadowCard,
        { width: largura },
        pressed && styles.pressionado,
      ]}
    >
      {fonte ? (
        <Image source={fonte} style={styles.foto} resizeMode="cover" />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.semFoto]} />
      )}

      <LinearGradient
        colors={[colors.veu.topo, colors.veu.base]}
        locations={[0.35, 1]}
        style={StyleSheet.absoluteFill}
      />

      {local.categoria_nome ? (
        <View style={styles.chip}>
          <Text style={styles.chipTexto}>{local.categoria_nome}</Text>
        </View>
      ) : null}

      <View style={styles.rodape}>
        <View style={styles.textos}>
          <Text style={styles.titulo} numberOfLines={2}>
            {local.nome}
          </Text>
          <Text style={styles.cidade} numberOfLines={1}>
            {local.cidade}
          </Text>
        </View>

        <View style={styles.seta}>
          <Ionicons name="arrow-forward" size={18} color={colors.primaria} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Na web, <Image> só com absoluteFill assumiria o tamanho natural do
  // arquivo; width/height 100% garantem que a foto preencha o card.
  foto: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },
  container: {
    height: 220,
    borderRadius: radius.xl - 4,
    overflow: "hidden",
    backgroundColor: colors.superficie,
    justifyContent: "space-between",
    padding: spacing.md,
  },
  pressionado: {
    opacity: 0.9,
  },
  semFoto: {
    backgroundColor: colors.superficieAlternativa,
  },
  chip: {
    alignSelf: "flex-start",
    backgroundColor: colors.primaria,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: 5,
  },
  chipTexto: {
    ...typography.pequeno,
    fontWeight: "700",
    color: colors.texto.sobrePrimaria,
  },
  rodape: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: spacing.sm,
  },
  textos: {
    flex: 1,
  },
  titulo: {
    ...typography.titulo2,
    color: colors.texto.sobreGradiente,
  },
  cidade: {
    ...typography.legenda,
    color: colors.texto.sobreGradienteSecundario,
    marginTop: 2,
  },
  seta: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.primaria,
    backgroundColor: "rgba(7,17,31,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
});
