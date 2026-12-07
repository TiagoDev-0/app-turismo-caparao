import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import { router } from "expo-router";

import TelaGradiente from "../../components/ui/TelaGradiente";
import CabecalhoSecao from "../../components/ui/CabecalhoSecao";
import { useLocais } from "../../hooks/useLocais";
import { useFavoritos } from "../../hooks/useFavoritos";
import {
  buscarLocaisComFallback,
  reiniciarConexao,
} from "../../services/locaisComFallback";
import { colors, radius, spacing, typography } from "../../theme";

// Configurações enxutas, todas funcionais: mostra de onde vêm os dados
// (API real ou demonstração) e permite tentar reconectar, gerencia os
// favoritos salvos no aparelho e exibe informações do app.
export default function ConfiguracoesScreen() {
  const { locais, carregando, recarregar } = useLocais(
    buscarLocaisComFallback,
    "Não foi possível verificar a conexão."
  );
  const { favoritos, limparFavoritos } = useFavoritos();
  const [confirmandoLimpeza, setConfirmandoLimpeza] = useState(false);

  const emDemonstracao = locais.some((local) => local.demo);
  const versao = Constants.expoConfig?.version ?? "1.0.0";

  function reconectar() {
    reiniciarConexao();
    recarregar();
  }

  function limpar() {
    if (!confirmandoLimpeza) {
      // Confirmação em dois toques (Alert com botões não funciona na web).
      setConfirmandoLimpeza(true);
      return;
    }
    limparFavoritos();
    setConfirmandoLimpeza(false);
  }

  return (
    <TelaGradiente comAbas>
      <CabecalhoSecao titulo="Configurações" />

      <ScrollView contentContainerStyle={styles.conteudo} showsVerticalScrollIndicator={false}>
        <Text style={styles.secao}>Dados</Text>
        <View style={styles.cartao}>
          <View style={styles.linha}>
            <Ionicons
              name={emDemonstracao ? "flask-outline" : "cloud-done-outline"}
              size={22}
              color={colors.primaria}
            />
            <View style={styles.textos}>
              <Text style={styles.titulo}>
                {carregando
                  ? "Verificando conexão..."
                  : emDemonstracao
                    ? "Modo demonstração"
                    : "Conectado ao servidor"}
              </Text>
              <Text style={styles.descricao}>
                {emDemonstracao
                  ? "O servidor não respondeu, então o app mostra locais ilustrativos de demonstração."
                  : "Os locais exibidos vêm da API do Turismo Caparaó."}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={reconectar}
            disabled={carregando}
            accessibilityRole="button"
            style={({ pressed }) => [styles.botao, pressed && styles.pressionado]}
          >
            {carregando ? (
              <ActivityIndicator size="small" color={colors.texto.sobrePrimaria} />
            ) : (
              <Ionicons name="refresh" size={16} color={colors.texto.sobrePrimaria} />
            )}
            <Text style={styles.botaoTexto}>Tentar reconectar</Text>
          </Pressable>
        </View>

        <Text style={styles.secao}>Favoritos</Text>
        <View style={styles.cartao}>
          <Pressable
            onPress={() => router.push("/favoritos")}
            accessibilityRole="button"
            style={({ pressed }) => [styles.linha, pressed && styles.pressionado]}
          >
            <Ionicons name="heart-outline" size={22} color={colors.primaria} />
            <View style={styles.textos}>
              <Text style={styles.titulo}>Locais salvos</Text>
              <Text style={styles.descricao}>
                {favoritos.length === 1
                  ? "1 local salvo neste aparelho"
                  : `${favoritos.length} locais salvos neste aparelho`}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.texto.secundario} />
          </Pressable>

          {favoritos.length > 0 && (
            <Pressable
              onPress={limpar}
              accessibilityRole="button"
              style={({ pressed }) => [styles.botaoPerigo, pressed && styles.pressionado]}
            >
              <Text style={styles.botaoPerigoTexto}>
                {confirmandoLimpeza ? "Toque novamente para confirmar" : "Remover todos os favoritos"}
              </Text>
            </Pressable>
          )}
        </View>

        <Text style={styles.secao}>Sobre</Text>
        <View style={styles.cartao}>
          <View style={styles.linha}>
            <Ionicons name="information-circle-outline" size={22} color={colors.primaria} />
            <View style={styles.textos}>
              <Text style={styles.titulo}>Turismo Pedra Menina</Text>
              <Text style={styles.descricao}>
                Guia turístico da região do Caparaó: atrativos, trilhas, cachoeiras,
                hospedagens e restaurantes. Projeto acadêmico em desenvolvimento.
              </Text>
              <Text style={styles.versao}>Versão {versao}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </TelaGradiente>
  );
}

const styles = StyleSheet.create({
  conteudo: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  secao: {
    ...typography.corpoNegrito,
    color: colors.texto.secundario,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  cartao: {
    backgroundColor: colors.superficie,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borda,
    padding: spacing.md,
    gap: spacing.md,
  },
  linha: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm + 4,
  },
  textos: {
    flex: 1,
    gap: 2,
  },
  titulo: {
    ...typography.corpoNegrito,
    color: colors.texto.primario,
  },
  descricao: {
    ...typography.legenda,
    color: colors.texto.secundario,
    lineHeight: 19,
  },
  versao: {
    ...typography.pequeno,
    color: colors.texto.secundario,
    marginTop: spacing.xs,
  },
  botao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.primaria,
  },
  botaoTexto: {
    ...typography.corpoNegrito,
    color: colors.texto.sobrePrimaria,
  },
  botaoPerigo: {
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "rgba(248,113,113,0.45)",
  },
  botaoPerigoTexto: {
    ...typography.corpoNegrito,
    color: colors.perigo,
  },
  pressionado: {
    opacity: 0.7,
  },
});
