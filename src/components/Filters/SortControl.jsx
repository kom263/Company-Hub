import { Box, FormControl, InputLabel, Select, MenuItem, IconButton, Tooltip } from '@mui/material';
import { ArrowUpward, ArrowDownward } from '@mui/icons-material';
import { useCompanyState, useCompanyDispatch } from '../../context/CompanyContext';

const SORT_OPTIONS = [
    { value: 'name', label: 'Name' },
    { value: 'industry', label: 'Industry' },
    { value: 'founded', label: 'Founded Year' },
    { value: 'employees', label: 'Employees' },
    { value: 'location', label: 'Location' },
];

export default function SortControl() {
    const { sortField, sortDirection } = useCompanyState();
    const dispatch = useCompanyDispatch();

    const toggleDirection = () => {
        dispatch({
            type: 'SET_SORT',
            payload: {
                field: sortField,
                direction: sortDirection === 'asc' ? 'desc' : 'asc',
            },
        });
    };

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel id="sort-label">Sort By</InputLabel>
                <Select
                    id="sort-select"
                    labelId="sort-label"
                    label="Sort By"
                    value={sortField}
                    onChange={(e) =>
                        dispatch({
                            type: 'SET_SORT',
                            payload: { field: e.target.value, direction: sortDirection },
                        })
                    }
                >
                    {SORT_OPTIONS.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                            {opt.label}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <Tooltip title={sortDirection === 'asc' ? 'Ascending' : 'Descending'}>
                <IconButton
                    id="sort-direction-btn"
                    size="small"
                    onClick={toggleDirection}
                    sx={{
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                    }}
                >
                    {sortDirection === 'asc' ? (
                        <ArrowUpward fontSize="small" />
                    ) : (
                        <ArrowDownward fontSize="small" />
                    )}
                </IconButton>
            </Tooltip>
        </Box>
    );
}
