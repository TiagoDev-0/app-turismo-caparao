import { Image, StyleSheet, Text, View } from "react-native";
import { colors } from "../../theme";

interface Props {
  // Multiplicador de tamanho (1 = cabeçalho da Home).
  escala?: number;
}

// Identidade visual: marca (montanha) + "Turismo / Pedra Menina".
export default function Logo({ escala = 1 }: Props) {
  return (
    <View style={styles.container} accessibilityRole="header" accessibilityLabel="Turismo Pedra Menina">
      <Image
        source={require("../../../assets/images/logo-marca.png")}
        style={{ width: 56 * escala, height: 24.3 * escala }}
        resizeMode="contain"
      />
      <View>
        <Text style={[styles.sobretitulo, { fontSize: 14 * escala }]}>Turismo</Text>
        <Text style={[styles.titulo, { fontSize: 20 * escala }]}>Pedra Menina</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sobretitulo: {
    color: colors.secundaria,
    fontWeight: "500",
    lineHeight: 16,
  },
  titulo: {
    color: colors.texto.sobreGradiente,
    fontWeight: "700",
    letterSpacing: -0.3,
    lineHeight: 22,
  },
});
