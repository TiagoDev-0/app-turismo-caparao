import TelaCategoria from "../components/TelaCategoria";
import { buscarLocaisPorCategoriaComFallback } from "../services/locaisComFallback";

export default function CachoeirasScreen() {
  return (
    <TelaCategoria
      titulo="Cachoeiras"
      placeholderBusca="Buscar cachoeiras..."
      mensagemErro="Não foi possível carregar as cachoeiras."
      mensagemVazio="Nenhuma cachoeira encontrada."
      buscador={() => buscarLocaisPorCategoriaComFallback("cachoeiras")}
    />
  );
}
