
export enum ExpenseType {
  MINHAS_CONTAS = 'MINHAS_CONTAS',
  CASA = 'CASA'
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
  type: ExpenseType;
}

export interface SalaryInfo {
  bruto: number;
  valeInternet: number;
  liquido: number;
}

export interface BudgetSummary {
  totalMinhasContas: number;
  totalCasa: number;
  totalGeral: number;
  saldoDevedor: number;
}
