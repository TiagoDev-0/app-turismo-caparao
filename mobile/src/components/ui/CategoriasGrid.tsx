import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import CategoriaCard from "./CategoriaCard";
import { imagemCategoria } from "../../data/imagens";
import { NomeCategoriaRota } from "../../types/Categoria";
import { colors, spacing, typography } from "../../theme";

const CATEGORIAS: {
  rota: NomeCategoriaRota;
  rotulo: string;
  icone: keyof typeof Ionicons.glyphMap;
}[] = [
  { rota: "trilhas", rotulo: "Trilhas", icone: "trail-sign" },
  { rota: "cachoeiras", rotulo: "Cachoeiras", icone: "water" },
  { rota: "hospedagens", rotulo: "Hospedagens", icone: "bed" },
  { rota: "restaurantes", rotulo: "Restaurantes", icone: "restaurant" },
];

// Seção "Categorias" da Home: grade 2x2 com atalho "Ver todas". A
// navegação reaproveita as rotas existentes (/trilhas, /cachoeiras, ...).
export default function CategoriasGrid() {
  return (
    <View style={styles.secao}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo} accessibilityRole="header">
          Categorias
        </Text>

        <Pressable
          onPress={() => router.push("/explorar")}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Ver todos os locais"
          style={({ pressed }) => [styles.verTodas, pressed && styles.pressionado]}
        >
          <Text style={styles.verTodasTexto}>Ver todas</Text>
          <Ionicons name="arrow-forward" size={16} color={colors.primaria} />
        </Pressable>
      </View>

      <View style={styles.grade}>
        {[0, 2].map((inicio) => (
          <View key={inicio} style={styles.linha}>
            {CATEGORIAS.slice(inicio, inicio + 2).map((categoria) => (
              <CategoriaCard
                key={categoria.rota}
                rotulo={categoria.rotulo}
                icone={categoria.icone}
                imagem={imagemCategoria[categoria.rota]}
                aoPressionar={() => router.push(`/${categoria.rota}`)}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  secao: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm + 4,
  },
  titulo: {
    ...typography.titulo3,
    color: colors.texto.sobreGradiente,
  },
  verTodas: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  verTodasTexto: {
    ...typography.corpoNegrito,
    color: colors.primaria,
  },
  pressionado: {
    opacity: 0.6,
  },
  grade: {
    gap: spacing.sm + 4,
  },
  linha: {
    flexDirection: "row",
    gap: spacing.sm + 4,
  },
});
