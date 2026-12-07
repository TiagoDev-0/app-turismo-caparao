import TelaCategoria from "../components/TelaCategoria";
import { buscarLocaisPorCategoriaComFallback } from "../services/locaisComFallback";

export default function HospedagensScreen() {
  return (
    <TelaCategoria
      titulo="Hospedagens"
      placeholderBusca="Buscar hospedagens..."
      mensagemErro="Não foi possível carregar as hospedagens."
      mensagemVazio="Nenhuma hospedagem encontrada."
      buscador={() => buscarLocaisPorCategoriaComFallback("hospedagens")}
    />
  );
}
