import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OperatorsState {
  searchTerm: string;
  sortField: 'name' | 'createdAt' | 'isWorking' | 'user';
  sortDirection: 'asc' | 'desc';
}

const initialState: OperatorsState = {
  searchTerm: '',
  sortField: 'createdAt',
  sortDirection: 'desc',
};

const operatorsSlice = createSlice({
  name: 'operators',
  initialState,
  reducers: {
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
  setSearchTerm,
  setSortField,
  setSortDirection,
} = operatorsSlice.actions;

export default operatorsSlice.reducer;
