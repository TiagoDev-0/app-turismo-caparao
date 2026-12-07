import { View, ActivityIndicator, StyleSheet } from "react-native";
import { useLocais } from "../../hooks/useLocais";
import { buscarLocaisComFallback } from "../../services/locaisComFallback";
import TelaGradiente from "../../components/ui/TelaGradiente";
import CabecalhoSecao from "../../components/ui/CabecalhoSecao";
import MapaTodosLocais from "../../components/MapaTodosLocais";
import { colors } from "../../theme";

// Aba de apresentação: reaproveita os mesmos dados da Home (API ou, se
// ela estiver indisponível, os dados de demonstração).
export default function MapaScreen() {
  const { locais, carregando } = useLocais(
    buscarLocaisComFallback,
    "Não foi possível carregar os locais no mapa."
  );

  return (
    <TelaGradiente comAbas>
      <CabecalhoSecao titulo="Mapa" subtitulo="Explore os locais próximos" />

      {carregando ? (
        <View style={styles.carregando}>
          <ActivityIndicator size="large" color={colors.primaria} />
        </View>
      ) : (
        <MapaTodosLocais locais={locais} />
      )}
    </TelaGradiente>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
