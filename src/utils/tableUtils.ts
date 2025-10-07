import { MergedOperator } from '../types';

export const getAllFieldNames = (operators: MergedOperator[]): string[] => {
  if (operators.length === 0) return [];

  const allFieldNames = new Set<string>();
  operators.forEach(operator => {
    Object.keys(operator.addons).forEach(fieldName => {
      allFieldNames.add(fieldName);
    });
  });

  return Array.from(allFieldNames);
};

export const filterAndSortOperators = (
  operators: MergedOperator[],
  searchTerm: string,
  sortField: 'name' | 'createdAt' | 'isWorking' | 'user',
  sortDirection: 'asc' | 'desc'
): MergedOperator[] => {
  if (!operators.length) return [];

  let filtered = operators.filter(operator =>
    operator.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  filtered.sort((a, b) => {
    let aValue: any;
    let bValue: any;

    if (sortField === 'user') {
      aValue = a.name;
      bValue = b.name;
    } else if (sortField === 'createdAt') {
      aValue = new Date(a[sortField]).getTime();
      bValue = new Date(b[sortField]).getTime();
    } else {
      aValue = a[sortField];
      bValue = b[sortField];
    }

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  return filtered;
};

export const paginateOperators = (
  operators: MergedOperator[],
  page: number,
  rowsPerPage: number
): MergedOperator[] => {
  const startIndex = page * rowsPerPage;
  return operators.slice(startIndex, startIndex + rowsPerPage);
};
