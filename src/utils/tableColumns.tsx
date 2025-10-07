import React from 'react';
import styled from 'styled-components';
import { Avatar, Checkbox, Typography, Box } from '@mui/material';
import { MergedOperator } from '../types';
import { formatDate, getAllFieldNames, BASE_COLUMN_IDS } from './';

export interface TableColumn {
  id: string;
  label: string;
  sortable?: boolean;
  width?: number;
  render?: (operator: MergedOperator, index: number) => React.ReactNode;
}

const TruncatedText = styled(Typography)`
  max-width: 350px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-style: italic;
`;

export const createTableColumns = (operators: MergedOperator[]): TableColumn[] => {
  const baseColumns: TableColumn[] = [
    {
      id: 'id',
      label: '#',
      width: 60,
      render: (operator, index) => index + 1,
    },
    {
      id: 'user',
      label: 'Користувач',
      sortable: true,
      width: 400,
      render: (operator) => (
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar
            src={operator.avatar}
            sx={{ width: 40, height: 40 }}
            alt={operator.name}
          >
            {operator.name.charAt(0)}
          </Avatar>
          <Typography variant="body2">{operator.name}</Typography>
        </Box>
      ),
    },
    {
      id: 'isWorking',
      label: 'Працює',
      sortable: true,
      width: 100,
      render: (operator) => (
        <Checkbox
          checked={operator.isWorking}
          disabled
          sx={{
            '&.Mui-checked': { color: '#F04259' },
          }}
        />
      ),
    },
    {
      id: 'createdAt',
      label: 'Дата доєднання',
      sortable: true,
      width: 250,
      render: (operator) => formatDate(operator.createdAt),
    },
  ];

  const fieldNames = getAllFieldNames(operators);
  const dynamicColumns: TableColumn[] = fieldNames.map(fieldName => ({
    id: fieldName.toLowerCase(),
    label: fieldName,
    width: 120,
    render: (operator) => (
      <TruncatedText
        variant="body2"
        title={operator.addons[fieldName] || ''}
      >
        {operator.addons[fieldName] || '—'}
      </TruncatedText>
    ),
  }));

  return [...baseColumns, ...dynamicColumns];
};

/**
 * Проверяет, является ли колонка базовой (не динамической)
 * @param columnId - ID колонки
 * @returns true если колонка базовая
 */
export const isBaseColumn = (columnId: string): boolean => {
  return BASE_COLUMN_IDS.includes(columnId);
};
