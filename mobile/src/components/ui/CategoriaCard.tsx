import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { colors, radius, spacing, typography } from "../../theme";

interface Props {
  rotulo: string;
  icone: keyof typeof Ionicons.glyphMap;
  imagem: ImageSourcePropType;
  aoPressionar: () => void;
}

// Card de categoria da Home: foto com véu escuro, ícone e nome.
export default function CategoriaCard({ rotulo, icone, imagem, aoPressionar }: Props) {
  return (
    <Pressable
      onPress={aoPressionar}
      accessibilityRole="button"
      accessibilityLabel={`Categoria ${rotulo}`}
      style={({ pressed }) => [styles.container, pressed && styles.pressionado]}
    >
      <Image source={imagem} style={styles.foto} resizeMode="cover" />
      <LinearGradient
        colors={["rgba(7,17,31,0.05)", colors.veu.base]}
        locations={[0.2, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.conteudo}>
        <Ionicons name={icone} size={22} color={colors.texto.sobreGradiente} />
        <Text style={styles.rotulo} numberOfLines={1}>
          {rotulo}
        </Text>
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
    flex: 1,
    height: 112,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.superficie,
    justifyContent: "flex-end",
  },
  pressionado: {
    opacity: 0.85,
  },
  conteudo: {
    padding: spacing.sm + 4,
    gap: 2,
  },
  rotulo: {
    ...typography.corpoNegrito,
    fontSize: 16,
    color: colors.texto.sobreGradiente,
  },
});
