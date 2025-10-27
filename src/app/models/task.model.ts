export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  priority?: 'high' | 'medium' | 'low';
  searchKeyword?: string;
  //status: 'Pending' | 'Completed';
  selected?: boolean;
  archived?: boolean;
}

