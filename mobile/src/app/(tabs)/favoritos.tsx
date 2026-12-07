import { useMemo } from "react";
import TelaGradiente from "../../components/ui/TelaGradiente";
import CabecalhoSecao from "../../components/ui/CabecalhoSecao";
import ListaLocais from "../../components/ListaLocais";
import { useLocais } from "../../hooks/useLocais";
import { useFavoritos } from "../../hooks/useFavoritos";
import { buscarLocaisComFallback } from "../../services/locaisComFallback";

export default function FavoritosScreen() {
  const { locais, carregando, erro } = useLocais(
    buscarLocaisComFallback,
    "Não foi possível carregar os locais."
  );

  const { favoritos, carregado } = useFavoritos();

  const locaisFavoritos = useMemo(() => {
    if (!carregado) return [];

    const idsFavoritos = new Set(favoritos);

    return locais.filter((local) => idsFavoritos.has(local.id));
  }, [locais, favoritos, carregado]);

  return (
    <TelaGradiente comAbas>
      <CabecalhoSecao
        titulo="Favoritos"
        subtitulo="Os lugares que você salvou para visitar"
      />

      <ListaLocais
        locais={locaisFavoritos}
        carregando={carregando || !carregado}
        erro={erro}
        mensagemVazio="Você ainda não salvou nenhum local. Toque no coração de um atrativo para guardá-lo aqui."
      />
    </TelaGradiente>
  );
}
