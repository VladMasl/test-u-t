import React, { useState, useMemo, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableHead,
  TableRow,
  Paper,
  TextField,
  TablePagination,
  TableSortLabel,
  Typography,
  Skeleton,
  Alert,
} from '@mui/material';
import { MergedOperator } from '../types';
import {
  filterAndSortOperators,
  paginateOperators,
  ROWS_PER_PAGE_OPTIONS,
  createTableColumns,
  isBaseColumn,
  type SortField,
  type SortDirection,
  type TableColumn
} from '../utils';
import { StyledTableContainer, StyledChip, StyledTableCell, paperStyles, searchFieldStyles, paginationStyles } from '../styles/styledComponents';
import { usePagination } from '../hooks/usePagination';

interface OperatorsTableProps {
  operators: MergedOperator[];
  isLoading: boolean;
  error?: string | null;
  searchTerm?: string;
  sortField?: 'name' | 'createdAt' | 'isWorking' | 'user';
  sortDirection?: 'asc' | 'desc';
  onSearchChange?: (term: string) => void;
  onSort?: (field: 'name' | 'createdAt' | 'isWorking' | 'user') => void;
}

export const OperatorsTable: React.FC<OperatorsTableProps> = ({
  operators,
  isLoading,
  error,
  searchTerm: externalSearchTerm,
  sortField: externalSortField,
  sortDirection: externalSortDirection,
  onSearchChange,
  onSort
}) => {
  const { page, rowsPerPage, handlePageChange, handleRowsPerPageChange } = usePagination();

  const [localState, setLocalState] = useState({
    searchTerm: '',
    sortField: 'createdAt' as SortField,
    sortDirection: 'desc' as SortDirection,
  });

  const currentSearchTerm = externalSearchTerm ?? localState.searchTerm;
  const currentSortField = externalSortField ?? localState.sortField;
  const currentSortDirection = externalSortDirection ?? localState.sortDirection;

  const filteredAndSortedOperators = useMemo(() => {
    return filterAndSortOperators(
      operators,
      currentSearchTerm,
      currentSortField,
      currentSortDirection
    );
  }, [operators, currentSearchTerm, currentSortField, currentSortDirection]);

  const paginatedOperators = useMemo(() => {
    return paginateOperators(filteredAndSortedOperators, page, rowsPerPage);
  }, [filteredAndSortedOperators, page, rowsPerPage]);

  const handleSort = useCallback((field: SortField) => {
    if (onSort) {
      onSort(field);
    } else {
      setLocalState(prev => ({
        ...prev,
        sortField: field,
        sortDirection: prev.sortField === field && prev.sortDirection === 'asc' ? 'desc' : 'asc',
      }));
    }
  }, [onSort]);


  const columns: TableColumn[] = useMemo(() => {
    return createTableColumns(operators);
  }, [operators]);

  const renderSkeleton = () => (
    <TableRow>
      {columns.map((column) => (
        <StyledTableCell key={column.id}>
          <Skeleton variant="text" width="80%" />
        </StyledTableCell>
      ))}
    </TableRow>
  );

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        Помилка завантаження даних: {error}
      </Alert>
    );
  }

  return (
    <Paper sx={paperStyles}>
      <TextField
        label="Пошук"
        placeholder="Ім'я користувача..."
        variant="outlined"
        value={currentSearchTerm}
        onChange={(e) => {
          const value = e.target.value;
          if (onSearchChange) {
            onSearchChange(value);
          } else {
            setLocalState(prev => ({ ...prev, searchTerm: value }));
          }
        }}
        sx={searchFieldStyles}
        disabled={isLoading}
      />

      <StyledTableContainer>
        <Table>
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <StyledTableCell
                    key={column.id}
                    width={column.width}
                  >
                        {column.sortable ? (
                          <TableSortLabel
                            active={currentSortField === column.id}
                            direction={currentSortField === column.id ? currentSortDirection : 'asc'}
                            onClick={() => column.sortable && handleSort(column.id as SortField)}
                          >
                        {isBaseColumn(column.id) ? (
                          column.label
                        ) : (
                          <StyledChip label={column.label} size="small" />
                        )}
                      </TableSortLabel>
                    ) : isBaseColumn(column.id) ? (
                      column.label
                    ) : (
                      <StyledChip label={column.label} size="small" />
                    )}
                  </StyledTableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                Array.from({ length: rowsPerPage }).map((_, index) => (
                  <React.Fragment key={index}>
                    {renderSkeleton()}
                  </React.Fragment>
                ))
              ) : paginatedOperators.length === 0 ? (
                <TableRow>
                  <StyledTableCell colSpan={columns.length} align="center">
                    <Typography variant="body2" color="text.secondary">
                      Дані не знайдено
                    </Typography>
                  </StyledTableCell>
                </TableRow>
              ) : (
                paginatedOperators.map((operator, index) => (
                  <TableRow key={operator.id} hover>
                    {columns.map((column) => (
                      <StyledTableCell key={column.id} width={column.width}>
                        {column.render
                          ? column.render(operator, index)
                          : String(operator[column.id as keyof MergedOperator] || '')
                        }
                      </StyledTableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </StyledTableContainer>

      <TablePagination
        component="div"
        count={filteredAndSortedOperators.length}
        page={page}
        onPageChange={handlePageChange}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleRowsPerPageChange}
        rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
        labelRowsPerPage="Рядків на сторінці:"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} з ${count !== -1 && count}`
        }
        disabled={isLoading}
        sx={paginationStyles}
      />
    </Paper>
  );
};
