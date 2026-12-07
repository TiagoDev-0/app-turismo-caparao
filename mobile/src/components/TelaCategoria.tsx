import { useMemo, useState } from "react";
import { View, StyleSheet } from "react-native";
import { router } from "expo-router";
import TelaGradiente from "./ui/TelaGradiente";
import CabecalhoSecao from "./ui/CabecalhoSecao";
import CampoBusca from "./ui/CampoBusca";
import ListaLocais from "./ListaLocais";
import { useLocais } from "../hooks/useLocais";
import { filtrarLocais } from "../utils/busca";
import { Local } from "../types/Local";
import { spacing } from "../theme";

interface Props {
  titulo: string;
  placeholderBusca: string;
  mensagemErro: string;
  mensagemVazio: string;
  buscador: () => Promise<Local[]>;
}

// Estrutura comum das telas de categoria (trilhas, cachoeiras,
// hospedagens, restaurantes) e da tela "Explorar" (todos os locais).
// Antes, cada tela repetia o mesmo código; agora elas só informam o título
// e a função que busca os dados.
export default function TelaCategoria({
  titulo,
  placeholderBusca,
  mensagemErro,
  mensagemVazio,
  buscador,
}: Props) {
  const { locais, carregando, erro } = useLocais(buscador, mensagemErro);
  const [busca, setBusca] = useState("");

  const locaisFiltrados = useMemo(() => filtrarLocais(locais, busca), [locais, busca]);

  return (
    <TelaGradiente>
      <CabecalhoSecao titulo={titulo} aoVoltar={() => router.back()} />

      <View style={styles.busca}>
        <CampoBusca valor={busca} aoMudar={setBusca} placeholder={placeholderBusca} />
      </View>

      <ListaLocais
        locais={locaisFiltrados}
        carregando={carregando}
        erro={erro}
        mensagemVazio={busca.trim() ? "Nenhum resultado para a sua busca." : mensagemVazio}
      />
    </TelaGradiente>
  );
}

const styles = StyleSheet.create({
  busca: {
    paddingHorizontal: spacing.md,
    marginTop: spacing.xs,
  },
});
