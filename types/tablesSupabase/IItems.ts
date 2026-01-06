export interface IItems {
  id: number;
  name: string;
  value: number;
  type: 'INCOME' | 'OUTCOME';
  id_sublist: number;
  created_at: string;
}
