import { Image, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BotaoVoltar from "../ui/BotaoVoltar";
import { Local } from "../../types/Local";
import { fonteImagem } from "../../utils/imagem";
import { colors, spacing } from "../../theme";

interface Props {
  local: Pick<Local, "imagem" | "imagemLocal">;
  aoVoltar: () => void;
}

// Foto grande no topo da tela de detalhes, com o botão de voltar
// flutuando por cima e um degradê que funde a foto ao fundo da tela.
export default function ImagemDestaque({ local, aoVoltar }: Props) {
  const insets = useSafeAreaInsets();
  const fonte = fonteImagem(local);

  return (
    <View style={styles.container}>
      {fonte ? (
        <Image source={fonte} style={styles.imagem} resizeMode="cover" />
      ) : (
        <View style={[styles.imagem, styles.semFoto]}>
          <Ionicons name="image-outline" size={40} color={colors.texto.secundario} />
        </View>
      )}

      <LinearGradient
        colors={["rgba(7,17,31,0.45)", "rgba(7,17,31,0)", colors.fundo]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <View style={[styles.botaoVoltar, { top: insets.top + spacing.sm }]}>
        <BotaoVoltar aoPressionar={aoVoltar} sobreImagem />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.superficie,
  },
  imagem: {
    width: "100%",
    height: 320,
  },
  semFoto: {
    backgroundColor: colors.superficieAlternativa,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoVoltar: {
    position: "absolute",
    left: spacing.md,
  },
});
