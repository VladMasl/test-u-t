import styled from '@emotion/styled';
import { TableContainer, Chip, TableCell } from '@mui/material';
import { SxProps, Theme } from '@mui/material/styles';
import { colors } from '../theme/theme';

export const StyledTableContainer = styled(TableContainer)`
  background-color: transparent;
  
  .MuiTable-root {
    min-width: 800px;
  }
`;

export const StyledChip = styled(Chip)`
  background-color: transparent !important;
  color: ${colors.primaryText} !important;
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

export const StyledTableCell = styled(TableCell)<{ width?: number }>`
  border-bottom: 1px solid ${colors.border};
  width: ${({ width }) => width ? `${width}px` : 'auto'};
  min-width: ${({ width }) => width ? `${width}px` : 'auto'};
  padding: 12px 16px;
  
  &.MuiTableCell-head {
    background-color: ${colors.white};
    font-weight: 600;
    color: ${colors.primaryText};
    border-bottom: 1px solid ${colors.border};
  }
  
  &.MuiTableCell-body {
    background-color: ${colors.white};
    color: ${colors.primaryText};
  }
`;

export const paperStyles: SxProps<Theme> = {
  backgroundColor: colors.white,
  borderRadius: '8px',
  boxShadow: `0 2px 4px ${colors.shadow}`,
  padding: '24px',
};

export const searchFieldStyles: SxProps<Theme> = {
  mb: 2,
  width: 300,
  '& .MuiOutlinedInput-root': {
    backgroundColor: colors.white,
    borderRadius: '4px',
    '& fieldset': {
      borderColor: colors.border,
      borderWidth: '1px',
    },
    '&:hover fieldset': {
      borderColor: colors.border,
    },
    '&.Mui-focused fieldset': {
      borderColor: colors.border,
      borderWidth: '1px',
    },
    '& input': {
      padding: '12px 14px',
      color: colors.black,
      '&::placeholder': {
        color: colors.black,
        opacity: 1,
      },
    },
  },
  '& .MuiInputLabel-root': {
    color: colors.lightText,
    fontSize: '14px',
    '&.Mui-focused': {
      color: colors.lightText,
    },
  },
};

export const paginationStyles: SxProps<Theme> = {
  borderTop: `1px solid ${colors.border}`,
  backgroundColor: colors.white,
  '& .MuiTablePagination-toolbar': {
    paddingLeft: 0,
    paddingRight: 0,
  },
  '& .MuiTablePagination-selectLabel': {
    color: colors.secondaryText,
  },
  '& .MuiTablePagination-displayedRows': {
    color: colors.primaryText,
  },
  '& .MuiTablePagination-actions': {
    '& .MuiIconButton-root': {
      color: colors.secondaryText,
      '&:hover': {
        backgroundColor: colors.lightBackground,
      },
    },
  },
};
