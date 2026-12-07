import { View, Text, Pressable, Linking, StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "../theme";

interface Props {
  latitude: number;
  longitude: number;
  titulo: string;
  descricao?: string;
}

// Versão usada quando o app roda no navegador (arquivo .web.tsx).
// react-native-maps não tem build para web (ele importa módulos nativos
// do React Native que quebram o bundler web). Por isso o Metro precisa
// de um arquivo .web.tsx separado — aqui mostramos um cartão simples
// com link para abrir a localização no Google Maps.
export default function MapaLocal({ latitude, longitude, titulo }: Props) {
  const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>
        O mapa interativo está disponível apenas no aplicativo mobile.
      </Text>
      <Pressable onPress={() => Linking.openURL(url)} accessibilityRole="link">
        <Text style={styles.link}>Ver “{titulo}” no Google Maps</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginTop: spacing.md + 4,
    padding: spacing.lg - 4,
    borderRadius: radius.lg,
    backgroundColor: colors.superficie,
    borderWidth: 1,
    borderColor: colors.borda,
    alignItems: "center",
    gap: spacing.sm + 2,
  },
  texto: {
    ...typography.corpo,
    color: colors.texto.secundario,
    textAlign: "center",
  },
  link: {
    ...typography.corpoNegrito,
    color: colors.primaria,
  },
});
