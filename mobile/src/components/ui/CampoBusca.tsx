import { Platform, Pressable, StyleSheet, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, typography } from "../../theme";

interface Props {
  valor: string;
  aoMudar: (texto: string) => void;
  placeholder: string;
}

// Campo de busca em pílula, no tema escuro. Filtra a lista já carregada
// em memória (ver utils/busca.ts) — não faz nenhuma chamada de API.
export default function CampoBusca({ valor, aoMudar, placeholder }: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={20} color={colors.texto.sobreGradiente} />
      <TextInput
        value={valor}
        onChangeText={aoMudar}
        placeholder={placeholder}
        placeholderTextColor={colors.texto.secundario}
        style={styles.input}
        returnKeyType="search"
        autoCorrect={false}
        selectionColor={colors.primaria}
        accessibilityLabel={placeholder}
      />
      {valor.length > 0 && (
        <Pressable
          onPress={() => aoMudar("")}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Limpar busca"
        >
          <Ionicons name="close-circle" size={18} color={colors.texto.secundario} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.superficie,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.borda,
    paddingHorizontal: spacing.md,
    height: 52,
    gap: spacing.sm + 2,
  },
  input: {
    flex: 1,
    fontSize: typography.corpo.fontSize + 1,
    color: colors.texto.primario,
    // Remove o contorno padrão do navegador (web). Só existe na web e não
    // consta nos tipos do React Native, por isso o cast.
    ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as object) : {}),
  },
});
