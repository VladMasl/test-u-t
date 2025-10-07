import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Operator, OperatorAddon } from '../../types';

interface OperatorsState {
  operators: Operator[];
  addons: OperatorAddon[];
  isLoading: boolean;
  error: string | null;
  searchTerm: string;
  sortField: 'name' | 'createdAt' | 'isWorking' | 'user';
  sortDirection: 'asc' | 'desc';
}

const initialState: OperatorsState = {
  operators: [],
  addons: [],
  isLoading: false,
  error: null,
  searchTerm: '',
  sortField: 'createdAt',
  sortDirection: 'desc',
};

const operatorsSlice = createSlice({
  name: 'operators',
  initialState,
  reducers: {
    setOperators: (state, action: PayloadAction<Operator[]>) => {
      state.operators = action.payload;
    },
    setAddons: (state, action: PayloadAction<OperatorAddon[]>) => {
      state.addons = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setSortField: (state, action: PayloadAction<'name' | 'createdAt' | 'isWorking' | 'user'>) => {
      state.sortField = action.payload;
    },
    setSortDirection: (state, action: PayloadAction<'asc' | 'desc'>) => {
      state.sortDirection = action.payload;
    },
  },
});

export const {
  setOperators,
  setAddons,
  setLoading,
  setError,
  setSearchTerm,
  setSortField,
  setSortDirection,
} = operatorsSlice.actions;

export default operatorsSlice.reducer;
