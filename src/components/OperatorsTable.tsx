import React, { useState, useMemo, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  TablePagination,
  TableSortLabel,
  Chip,
  Typography,
  Skeleton,
  Alert,
} from '@mui/material';
import styled from 'styled-components';
import { MergedOperator } from '../types';
import {
  filterAndSortOperators,
  paginateOperators,
  ROWS_PER_PAGE_OPTIONS,
  DEFAULT_ROWS_PER_PAGE,
  createTableColumns,
  isBaseColumn,
  type SortField,
  type SortDirection,
  type TableColumn
} from '../utils';

const StyledTableContainer = styled(TableContainer)`
  background-color: transparent;
  
  .MuiTable-root {
    min-width: 800px;
  }
`;

const StyledChip = styled(Chip)`
  background-color: transparent !important;
  color: #333333 !important;
  font-size: 14px;
  font-weight: 600;
  height: auto;
  padding: 0;
  border: none;
  box-shadow: none;
  
  .MuiChip-label {
    padding: 0;
    font-weight: 600;
  }
`;

const StyledTableCell = styled(TableCell)<{ width?: number }>`
  border-bottom: 1px solid #e0e0e0;
  width: ${({ width }) => width ? `${width}px` : 'auto'};
  min-width: ${({ width }) => width ? `${width}px` : 'auto'};
  padding: 12px 16px;
  
  &.MuiTableCell-head {
    background-color: #ffffff;
    font-weight: 600;
    color: #333333;
    border-bottom: 1px solid #e0e0e0;
  }
  
  &.MuiTableCell-body {
    background-color: #ffffff;
    color: #333333;
  }
`;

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

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE);

  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const [localSortField, setLocalSortField] = useState<SortField>('createdAt');
  const [localSortDirection, setLocalSortDirection] = useState<SortDirection>('desc');

  const currentSearchTerm = externalSearchTerm !== undefined ? externalSearchTerm : localSearchTerm;
  const currentSortField = externalSortField !== undefined ? externalSortField : localSortField;
  const currentSortDirection = externalSortDirection !== undefined ? externalSortDirection : localSortDirection;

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
      if (localSortField === field) {
        setLocalSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
      } else {
        setLocalSortField(field);
        setLocalSortDirection('asc');
      }
    }
  }, [localSortField, onSort]);

  const handlePageChange = useCallback((_: unknown, newPage: number) => {
    setPage(newPage);
  }, []);

  const handleRowsPerPageChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);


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
    <Paper sx={{ 
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      padding: '24px',
    }}>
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
            setLocalSearchTerm(value);
          }
        }}
        sx={{ 
          mb: 2, 
          width: 300,
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#ffffff',
            borderRadius: '4px',
            '& fieldset': {
              borderColor: '#e0e0e0',
              borderWidth: '1px',
            },
            '&:hover fieldset': {
              borderColor: '#e0e0e0',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#e0e0e0',
              borderWidth: '1px',
            },
            '& input': {
              padding: '12px 14px',
              color: '#000000',
              '&::placeholder': {
                color: '#000000',
                opacity: 1,
              },
            },
          },
          '& .MuiInputLabel-root': {
            color: '#6b7280',
            fontSize: '14px',
            '&.Mui-focused': {
              color: '#6b7280',
            },
          },
        }}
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
        labelRowsPerPage="Rows per page:"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} з ${count !== -1 ? count : `більше ніж ${to}`}`
        }
        disabled={isLoading}
        sx={{
          borderTop: '1px solid #e0e0e0',
          backgroundColor: '#ffffff',
          '& .MuiTablePagination-toolbar': {
            paddingLeft: 0,
            paddingRight: 0,
          },
          '& .MuiTablePagination-selectLabel': {
            color: '#666666',
          },
          '& .MuiTablePagination-displayedRows': {
            color: '#333333',
          },
          '& .MuiTablePagination-actions': {
            '& .MuiIconButton-root': {
              color: '#666666',
              '&:hover': {
                backgroundColor: '#f5f5f5',
              },
            },
          },
        }}
      />
    </Paper>
  );
};
