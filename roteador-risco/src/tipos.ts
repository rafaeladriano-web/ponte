export interface Categoria {
  id: string;
  nome: string;
  por_que_e_arriscado: string;
  sinais: string[];
  exemplos: string[];
  aviso: string;
  quem_consultar: string;
}

export type NivelRisco = "baixo" | "medio" | "alto";

export interface CategoriaDetectada {
  categoria: Categoria;
  sinaisEncontrados: string[];
  nivel: NivelRisco;
}

export interface ResultadoClassificacao {
  temRisco: boolean;
  categorias: CategoriaDetectada[];
}
