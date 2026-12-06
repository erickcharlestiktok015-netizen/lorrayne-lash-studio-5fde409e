export type Categoria = "cilios" | "sobrancelha" | "curso";

export type Servico = {
  id: string;
  nome: string;
  categoria: Categoria;
  preco: number | null; // null = sob consulta
  manutencao: number | null;
  descricao: string;
  duracao: string;
};

export const SERVICOS: Servico[] = [
  { id: "angel", nome: "Angel", categoria: "cilios", preco: 135, manutencao: 115, descricao: "Efeito leve e angelical, fios em leque que abrem o olhar.", duracao: "2h" },
  { id: "egipcio", nome: "Egípcio", categoria: "cilios", preco: 140, manutencao: 120, descricao: "Olhar alongado e marcante, inspirado no delineado egípcio.", duracao: "2h30" },
  { id: "fox", nome: "Fox", categoria: "cilios", preco: 140, manutencao: 120, descricao: "Efeito raposa: volume concentrado no canto externo.", duracao: "2h30" },
  { id: "fox-marrom", nome: "Fox Marrom", categoria: "cilios", preco: 140, manutencao: 120, descricao: "O efeito Fox com fios marrons, mais suave e natural.", duracao: "2h30" },
  { id: "luxo", nome: "Luxo", categoria: "cilios", preco: 130, manutencao: 110, descricao: "Volume denso e sofisticado para quem ama impacto.", duracao: "2h30" },
  { id: "luxo-marrom", nome: "Luxo Marrom", categoria: "cilios", preco: 130, manutencao: 110, descricao: "O volume do Luxo com fios marrons.", duracao: "2h30" },
  { id: "brasileiro", nome: "Brasileiro", categoria: "cilios", preco: 125, manutencao: 105, descricao: "Volume brasileiro com fios em Y, cheio e texturizado.", duracao: "2h" },
  { id: "brasileiro-marrom", nome: "Brasileiro Marrom", categoria: "cilios", preco: 125, manutencao: null, descricao: "Volume brasileiro com fios marrons, efeito natural.", duracao: "2h" },
  { id: "design", nome: "Design de sobrancelha", categoria: "sobrancelha", preco: 35, manutencao: null, descricao: "Mapeamento e design pensados para o seu rosto.", duracao: "40min" },
  { id: "henna", nome: "Sobrancelha com henna", categoria: "sobrancelha", preco: 50, manutencao: null, descricao: "Design + henna para preencher e definir.", duracao: "1h" },
  { id: "buco", nome: "Buço", categoria: "sobrancelha", preco: 15, manutencao: null, descricao: "Remoção rápida e cuidadosa.", duracao: "15min" },
  { id: "curso", nome: "Curso de cílios", categoria: "curso", preco: null, manutencao: null, descricao: "Aprenda a técnica do zero com a Lorrayne. Valores e turmas sob consulta.", duracao: "Turmas" },
];

export const SINAL_PERCENTUAL = 0.3;

/** Sinal de 30% arredondado ao centavo (Angel R$ 135 → R$ 40,50). */
export function calcularSinal(preco: number): number {
  return Math.round(preco * SINAL_PERCENTUAL * 100) / 100;
}

export function formatarBRL(v: number): string {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Provisório: trocar pelo número e horários reais.
export const WHATSAPP = "5531900000000";
export const WHATSAPP_EXIBICAO = "(31) 9 0000-0000";
export const HORARIOS_TEXTO = [
  { dia: "Terça a sexta", hora: "09h às 19h" },
  { dia: "Sábado", hora: "08h às 16h" },
  { dia: "Domingo e segunda", hora: "Fechado" },
];
export const ENDERECO = "Rua Nossa Senhora da Glória, 107 — 1º de Maio, Belo Horizonte - MG";

const SLOTS_SEMANA = ["09:00", "11:00", "13:30", "15:30", "17:30"];
const SLOTS_SABADO = ["08:00", "10:00", "12:30", "14:30"];

/** Horários do dia (provisório): fechado domingo (0) e segunda (1). */
export function horariosDoDia(d: Date): string[] {
  const dia = d.getDay();
  if (dia === 0 || dia === 1) return [];
  return dia === 6 ? SLOTS_SABADO : SLOTS_SEMANA;
}

export function proximosDias(qtd: number, base = new Date()): Date[] {
  const out: Date[] = [];
  for (let i = 1; out.length < qtd; i++) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    if (horariosDoDia(d).length) out.push(d);
  }
  return out;
}

export function apenasDigitos(s: string) {
  return s.replace(/\D/g, "");
}

export function formatarTelefone(s: string) {
  const d = apenasDigitos(s).slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function telefoneValido(s: string) {
  const n = apenasDigitos(s).length;
  return n === 10 || n === 11;
}
