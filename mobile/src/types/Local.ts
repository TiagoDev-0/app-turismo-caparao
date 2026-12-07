import type { ImageSourcePropType } from "react-native";

// Tipo central do domínio "Local".
//
// `dificuldade` e `duracao_minutos` foram adicionados na migração
// 002_add_campos_detalhe_locais.sql (backend/migrations). São opcionais
// porque locais cadastrados antes da migração podem não ter esses
// valores preenchidos — a UI trata a ausência graciosamente.
export interface Local {
  id: number;
  nome: string;
  cidade: string;
  descricao: string;
  avaliacao: number;
  // URL da foto (vem da API). Vazia quando o local é de demonstração.
  imagem: string;
  latitude: number | string;
  longitude: number | string;
  categoria_id?: number;
  categoria_nome?: string;
  dificuldade?: "facil" | "moderado" | "dificil" | null;
  duracao_minutos?: number | null;

  // --- Somente para dados de demonstração (src/data/locaisDemo.ts) ---
  // Foto empacotada no app (require). A API nunca envia estes campos.
  imagemLocal?: ImageSourcePropType;
  // true = registro fictício de fallback; ausente/false = veio da API.
  demo?: boolean;
}
