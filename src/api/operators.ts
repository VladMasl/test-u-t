import { apiClient } from './client';
import { Operator, OperatorAddon } from '../types';

export const operatorsApi = {
  getOperators: () => apiClient.post<Operator[]>('operator'),
  getOperatorAddons: () => apiClient.post<OperatorAddon[]>('operatorAddon'),
};
