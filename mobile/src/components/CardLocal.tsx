import { Image, Pressable, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Local } from "../types/Local";
import Avaliacao from "./ui/Avaliacao";
import { useFavoritos } from "../hooks/useFavoritos";
import { fonteImagem } from "../utils/imagem";
import { colors, spacing, radius, typography } from "../theme";

interface Props {
  local: Local;
}

export default function CardLocal({ local }: Props) {
  const { ehFavorito, alternarFavorito } = useFavoritos();
  const fonte = fonteImagem(local);
  const favorito = ehFavorito(local.id);

  function abrirDetalhes() {
    // Guarda de segurança: nunca navega com um id vazio/undefined,
    // que era exatamente o que gerava a URL /locais/undefined no backend.
    if (!local?.id) {
      console.warn("CardLocal: local sem ID válido, navegação cancelada.");
      return;
    }
    router.push(`/detalhes/${local.id}`);
  }

  return (
    <View style={styles.container}>
      <Pressable
        onPress={abrirDetalhes}
        accessibilityRole="button"
        accessibilityLabel={`${local.nome}, ${local.cidade}`}
        style={({ pressed }) => [styles.area, pressed && styles.pressionado]}
      >
      {fonte ? (
        <Image source={fonte} style={styles.imagem} resizeMode="cover" />
      ) : (
        <View style={[styles.imagem, styles.imagemPlaceholder]}>
          <Ionicons name="image-outline" size={22} color={colors.texto.secundario} />
        </View>
      )}

      <View style={styles.conteudo}>
        <Text style={styles.titulo} numberOfLines={1}>
          {local.nome}
        </Text>

        <View style={styles.linhaLocalizacao}>
          <Ionicons name="location-outline" size={13} color={colors.texto.secundario} />
          <Text style={styles.cidade} numberOfLines={1}>
            {local.cidade}
          </Text>
        </View>

        <View style={styles.rodape}>
          <Avaliacao nota={local.avaliacao} />
          {local.categoria_nome ? (
            <Text style={styles.categoria} numberOfLines={1}>
              {local.categoria_nome}
            </Text>
          ) : null}
        </View>
      </View>
      </Pressable>

      <Pressable
        onPress={() => alternarFavorito(local.id)}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={favorito ? "Remover dos favoritos" : "Salvar nos favoritos"}
        style={styles.botaoFavorito}
      >
        <Ionicons
          name={favorito ? "heart" : "heart-outline"}
          size={22}
          color={favorito ? colors.primaria : colors.texto.secundario}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.superficie,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borda,
    marginBottom: spacing.sm + 4,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  // Área clicável do card (foto + textos); o coração fica ao lado, fora
  // dela, para não aninhar botões (inválido no HTML da web).
  area: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + 4,
    borderRadius: radius.md,
  },
  pressionado: {
    opacity: 0.75,
  },
  imagem: {
    width: 88,
    height: 88,
    borderRadius: radius.md + 2,
  },
  imagemPlaceholder: {
    backgroundColor: colors.superficieAlternativa,
    alignItems: "center",
    justifyContent: "center",
  },
  conteudo: {
    flex: 1,
    gap: 4,
  },
  titulo: {
    ...typography.corpoNegrito,
    fontSize: 16,
    color: colors.texto.primario,
  },
  linhaLocalizacao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  cidade: {
    ...typography.legenda,
    color: colors.texto.secundario,
    flexShrink: 1,
  },
  rodape: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: 2,
  },
  categoria: {
    ...typography.pequeno,
    color: colors.texto.secundario,
    flexShrink: 1,
  },
  botaoFavorito: {
    alignSelf: "flex-start",
    padding: 4,
  },
});
