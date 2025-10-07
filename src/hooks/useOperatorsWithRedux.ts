import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from './redux';
import { operatorsApi } from '../api/operators';
import { MergedOperator } from '../types';
import {
  setSearchTerm,
  setSortField,
  setSortDirection
} from '../store/slices/operatorsSlice';


export const useOperatorsWithRedux = () => {
  const dispatch = useAppDispatch();
  const { searchTerm, sortField, sortDirection } = useAppSelector(
    (state) => state.operators
  );

  const { data: operators, isLoading: operatorsLoading, error: operatorsError } = useQuery({
    queryKey: ['operators'],
    queryFn: operatorsApi.getOperators,
  });

  const { data: addons, isLoading: addonsLoading, error: addonsError } = useQuery({
    queryKey: ['operatorAddons'],
    queryFn: operatorsApi.getOperatorAddons,
  });


  const mergedData: MergedOperator[] = React.useMemo(() => {
    if (!Array.isArray(operators) || !Array.isArray(addons)) {
      return [];
    }

    return operators.map(operator => {
      const operatorAddons = addons.filter(addon => addon.id === operator.id);
      const addonsMap = operatorAddons.reduce((acc, addon) => {
        acc[addon.fieldName] = addon.text;
        return acc;
      }, {} as Record<string, string>);

      return {
        ...operator,
        addons: addonsMap,
      };
    });
  }, [operators, addons]);

  const handleSearchChange = (term: string) => {
    dispatch(setSearchTerm(term));
  };

  const handleSort = (field: 'name' | 'createdAt' | 'isWorking' | 'user') => {
    if (sortField === field) {
      dispatch(setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc'));
    } else {
      dispatch(setSortField(field));
      dispatch(setSortDirection('asc'));
    }
  };

  return {
    operators: mergedData,
    isLoading: operatorsLoading || addonsLoading,
    error: operatorsError?.message || addonsError?.message || null,
    searchTerm,
    sortField,
    sortDirection,
    handleSearchChange,
    handleSort,
  };
};
