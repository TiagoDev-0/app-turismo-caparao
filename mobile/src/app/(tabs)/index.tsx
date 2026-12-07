import { useMemo, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import TelaGradiente from "../../components/ui/TelaGradiente";
import CabecalhoApp from "../../components/ui/CabecalhoApp";
import CampoBusca from "../../components/ui/CampoBusca";
import BadgeDemo from "../../components/ui/BadgeDemo";
import CategoriasGrid from "../../components/ui/CategoriasGrid";
import BotaoMapa from "../../components/ui/BotaoMapa";
import DestaquesCarrossel from "../../components/DestaquesCarrossel";
import CardLocal from "../../components/CardLocal";
import EstadoCarregando from "../../components/EstadoCarregando";
import EstadoErro from "../../components/EstadoErro";
import { useLocais } from "../../hooks/useLocais";
import {
  buscarLocaisComFallback,
  reiniciarConexao,
} from "../../services/locaisComFallback";
import { filtrarLocais } from "../../utils/busca";
import { fonteImagem } from "../../utils/imagem";
import { obterSaudacao } from "../../utils/saudacao";
import { colors, spacing, typography } from "../../theme";

const QUANTIDADE_DESTAQUES = 5;

export default function HomeScreen() {
  // Tenta a API; se ela não responder, useLocais recebe os dados de
  // demonstração (ver services/locaisComFallback.ts). A tela não precisa
  // saber de onde os dados vieram, exceto para exibir o aviso de demo.
  const { locais, carregando, erro, recarregar } = useLocais(
    buscarLocaisComFallback,
    "Não foi possível carregar os locais."
  );

  const [busca, setBusca] = useState("");
  const buscando = busca.trim().length > 0;

  const resultados = useMemo(() => filtrarLocais(locais, busca), [locais, busca]);
  const emDemonstracao = locais.some((local) => local.demo);
  const saudacao = useMemo(() => obterSaudacao(), []);

  // Destaques: os mais bem avaliados que têm foto.
  const destaques = useMemo(
    () =>
      locais
        .filter((local) => fonteImagem(local))
        .sort((a, b) => Number(b.avaliacao) - Number(a.avaliacao))
        .slice(0, QUANTIDADE_DESTAQUES),
    [locais]
  );

  function atualizar() {
    reiniciarConexao(); // volta a tentar a API real
    recarregar();
  }

  return (
    <TelaGradiente comAbas>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
        refreshControl={
          <RefreshControl
            refreshing={carregando && locais.length > 0}
            onRefresh={atualizar}
            tintColor={colors.primaria}
            colors={[colors.primaria]}
            progressBackgroundColor={colors.superficie}
          />
        }
      >
        <CabecalhoApp />

        <View style={styles.saudacao}>
          <Text style={styles.titulo}>{saudacao}</Text>
          <Text style={styles.subtitulo}>
            Descubra o Caparaó de um jeito ainda mais especial.
          </Text>
        </View>

        <View style={styles.busca}>
          <CampoBusca
            valor={busca}
            aoMudar={setBusca}
            placeholder="O que deseja conhecer?"
          />
        </View>

        {emDemonstracao && <BadgeDemo />}

        {carregando && locais.length === 0 ? (
          <View style={styles.estado}>
            <EstadoCarregando />
          </View>
        ) : erro && locais.length === 0 ? (
          <View style={styles.estado}>
            <EstadoErro mensagem={erro} />
          </View>
        ) : buscando ? (
          <View style={styles.resultados}>
            <Text style={styles.contagem}>
              {resultados.length === 1
                ? "1 resultado"
                : `${resultados.length} resultados`}
            </Text>

            {resultados.map((local) => (
              <CardLocal key={local.id} local={local} />
            ))}

            {resultados.length === 0 && (
              <View style={styles.vazio}>
                <Ionicons name="search-outline" size={32} color={colors.texto.secundario} />
                <Text style={styles.vazioTitulo}>Nada encontrado</Text>
                <Text style={styles.vazioTexto}>
                  Tente buscar por trilhas, cachoeiras, hospedagens ou restaurantes.
                </Text>
              </View>
            )}
          </View>
        ) : (
          <>
            {destaques.length > 0 && (
              <View style={styles.destaques}>
                <DestaquesCarrossel locais={destaques} />
              </View>
            )}

            <CategoriasGrid />
            <BotaoMapa />
          </>
        )}
      </ScrollView>
    </TelaGradiente>
  );
}

const styles = StyleSheet.create({
  conteudo: {
    paddingBottom: spacing.xl,
  },
  saudacao: {
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  titulo: {
    ...typography.titulo1,
    color: colors.texto.sobreGradiente,
  },
  subtitulo: {
    ...typography.subtitulo,
    color: colors.texto.secundario,
    marginTop: spacing.xs,
    lineHeight: 22,
  },
  busca: {
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  destaques: {
    marginTop: spacing.md,
  },
  estado: {
    minHeight: 260,
    justifyContent: "center",
  },
  resultados: {
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  contagem: {
    ...typography.legenda,
    color: colors.texto.secundario,
    marginBottom: spacing.sm + 4,
  },
  vazio: {
    alignItems: "center",
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
  vazioTitulo: {
    ...typography.titulo3,
    color: colors.texto.sobreGradiente,
  },
  vazioTexto: {
    ...typography.corpo,
    color: colors.texto.secundario,
    textAlign: "center",
  },
});
