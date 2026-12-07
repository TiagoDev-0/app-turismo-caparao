import TelaCategoria from "../components/TelaCategoria";
import { buscarLocaisComFallback } from "../services/locaisComFallback";

// Destino do "Ver todas" da Home: lista todos os locais, com busca.
export default function ExplorarScreen() {
  return (
    <TelaCategoria
      titulo="Explorar"
      placeholderBusca="O que deseja conhecer?"
      mensagemErro="Não foi possível carregar os locais."
      mensagemVazio="Nenhum local encontrado."
      buscador={buscarLocaisComFallback}
    />
  );
}
