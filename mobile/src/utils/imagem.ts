import type { ImageSourcePropType } from "react-native";
import { Local } from "../types/Local";

// Resolve a fonte da foto de um Local: imagem empacotada (demonstração)
// tem prioridade; senão usa a URL da API. Retorna null quando não há foto,
// para a UI exibir um placeholder em vez de uma imagem quebrada.
export function fonteImagem(
  local: Pick<Local, "imagem" | "imagemLocal">
): ImageSourcePropType | null {
  if (local.imagemLocal) return local.imagemLocal;
  if (local.imagem) return { uri: local.imagem };
  return null;
}
