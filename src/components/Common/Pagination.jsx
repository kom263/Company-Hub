import { Box, Pagination as MuiPagination, FormControl, Select, MenuItem, Typography } from '@mui/material';
import { useCompanyState, useCompanyDispatch } from '../../context/CompanyContext';

export default function Pagination({ totalPages, totalResults }) {
    const { currentPage, pageSize } = useCompanyState();
    const dispatch = useCompanyDispatch();

    return (
        <Box
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 2,
                mt: 3,
                pt: 2,
                borderTop: '1px solid',
                borderColor: 'divider',
            }}
        >
            <Typography variant="body2" color="text.secondary">
                Showing{' '}
                <strong>{Math.min((currentPage - 1) * pageSize + 1, totalResults)}</strong>–
                <strong>{Math.min(currentPage * pageSize, totalResults)}</strong> of{' '}
                <strong>{totalResults}</strong> companies
            </Typography>

            <MuiPagination
                id="pagination"
                count={totalPages}
                page={currentPage}
                onChange={(_, page) => dispatch({ type: 'SET_PAGE', payload: page })}
                color="primary"
                shape="rounded"
                showFirstButton
                showLastButton
                sx={{
                    '& .MuiPaginationItem-root': {
                        borderRadius: 2,
                        fontWeight: 600,
                    },
                }}
            />

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" color="text.secondary">
                    Per page:
                </Typography>
                <FormControl size="small">
                    <Select
                        id="page-size-select"
                        value={pageSize}
                        onChange={(e) =>
                            dispatch({ type: 'SET_PAGE_SIZE', payload: e.target.value })
                        }
                        sx={{ fontSize: '0.85rem', minWidth: 64 }}
                    >
                        {[3, 6, 9, 12].map((n) => (
                            <MenuItem key={n} value={n}>
                                {n}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>
        </Box>
    );
}
