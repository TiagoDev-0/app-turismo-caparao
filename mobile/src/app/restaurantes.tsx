import TelaCategoria from "../components/TelaCategoria";
import { buscarLocaisPorCategoriaComFallback } from "../services/locaisComFallback";

export default function RestaurantesScreen() {
  return (
    <TelaCategoria
      titulo="Restaurantes"
      placeholderBusca="Buscar restaurantes..."
      mensagemErro="Não foi possível carregar os restaurantes."
      mensagemVazio="Nenhum restaurante encontrado."
      buscador={() => buscarLocaisPorCategoriaComFallback("restaurantes")}
    />
  );
}
