export interface Loan {
  readonly id: number;
  title: string;
  reader: string;
  course: string;
  dueDate: string;
  overdue: boolean;
}
