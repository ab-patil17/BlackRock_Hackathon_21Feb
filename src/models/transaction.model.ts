export interface Expense {
  date: string;
  amount: number;
}

export interface Transaction {
  date: string;
  amount: number;
  ceiling: number;
  remanent: number;
}

export interface InvalidTransaction extends Transaction {
  message: string;
}

export interface TransactionWithK extends Transaction { inKPeriod: boolean; }