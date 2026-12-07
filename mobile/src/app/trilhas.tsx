import TelaCategoria from "../components/TelaCategoria";
import { buscarLocaisPorCategoriaComFallback } from "../services/locaisComFallback";

export default function TrilhasScreen() {
  return (
    <TelaCategoria
      titulo="Trilhas"
      placeholderBusca="Buscar trilhas..."
      mensagemErro="Não foi possível carregar as trilhas."
      mensagemVazio="Nenhuma trilha encontrada."
      buscador={() => buscarLocaisPorCategoriaComFallback("trilhas")}
    />
  );
}
