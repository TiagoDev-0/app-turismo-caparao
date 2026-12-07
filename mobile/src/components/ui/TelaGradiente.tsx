import { ReactNode } from "react";
import { StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../theme";

interface Props {
  children: ReactNode;
  // Telas dentro da barra de abas: a barra já cuida da área segura
  // inferior, então só reservamos o topo.
  comAbas?: boolean;
}

// Wrapper de tela: fundo azul-marinho em gradiente sutil e respeito à
// área segura do aparelho (notch, barra de status). O nome foi mantido
// porque todas as telas já o utilizam.
export default function TelaGradiente({ children, comAbas = false }: Props) {
  return (
    <LinearGradient
      colors={[colors.gradiente.inicio, colors.gradiente.fim]}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.6, y: 1 }}
      style={styles.gradiente}
    >
      <SafeAreaView
        style={styles.area}
        edges={comAbas ? ["top", "left", "right"] : ["top", "bottom", "left", "right"]}
      >
        {children}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradiente: {
    flex: 1,
  },
  area: {
    flex: 1,
  },
});
