import MapView, { Marker } from "react-native-maps";
import { router } from "expo-router";
import { Local } from "../types/Local";

interface Props {
  locais: Local[];
}

// Versão nativa (iOS/Android) do mapa geral, usado na aba Mapa.
// Reaproveita os mesmos dados de `locais` já buscados pelo hook
// useLocais existente — nenhuma chamada de API nova.
export default function MapaTodosLocais({ locais }: Props) {
  const pontosValidos = locais.filter(
    (local) => !isNaN(Number(local.latitude)) && !isNaN(Number(local.longitude))
  );

  // Região que enquadra TODOS os pontos (os locais do Caparaó se espalham
  // por mais de uma cidade/estado, então centralizar no primeiro não basta).
  let regiaoInicial;
  if (pontosValidos.length > 0) {
    const latitudes = pontosValidos.map((l) => Number(l.latitude));
    const longitudes = pontosValidos.map((l) => Number(l.longitude));
    const minLat = Math.min(...latitudes);
    const maxLat = Math.max(...latitudes);
    const minLon = Math.min(...longitudes);
    const maxLon = Math.max(...longitudes);

    regiaoInicial = {
      latitude: (minLat + maxLat) / 2,
      longitude: (minLon + maxLon) / 2,
      latitudeDelta: Math.max((maxLat - minLat) * 1.5, 0.05),
      longitudeDelta: Math.max((maxLon - minLon) * 1.5, 0.05),
    };
  }

  return (
    <MapView style={{ flex: 1 }} initialRegion={regiaoInicial} userInterfaceStyle="dark">
      {pontosValidos.map((local) => (
        <Marker
          key={local.id}
          coordinate={{
            latitude: Number(local.latitude),
            longitude: Number(local.longitude),
          }}
          title={local.nome}
          description={local.cidade}
          onCalloutPress={() => router.push(`/detalhes/${local.id}`)}
        />
      ))}
    </MapView>
  );
}
