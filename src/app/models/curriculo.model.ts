export interface Experiencia {
  empresa: string;
  cargo: string;
  periodo: string;
  descricao?: string;
}

export interface Curriculo {
  id?: number;
  usuarioId: number;
  titulo: string;
  resumo?: string;
  formacao?: string;
  experiencias?: Experiencia[];
  habilidades?: string[];
  linkedin?: string;
}
