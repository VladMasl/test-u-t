import React from 'react';
import { useOperatorsWithRedux } from '../hooks/useOperatorsWithRedux';
import { OperatorsTable } from './OperatorsTable';

export const OperatorsTableHybrid: React.FC = () => {
  const {
    operators,
    isLoading,
    error,
    searchTerm,
    sortField,
    sortDirection,
    handleSearchChange,
    handleSort,
  } = useOperatorsWithRedux();

  return (
    <OperatorsTable
      operators={operators}
      isLoading={isLoading}
      error={error}
      searchTerm={searchTerm}
      sortField={sortField}
      sortDirection={sortDirection}
      onSearchChange={handleSearchChange}
      onSort={handleSort}
    />
  );
};
