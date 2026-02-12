import {
    Box,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Button,
    Chip,
} from '@mui/material';
import { FilterAltOff } from '@mui/icons-material';
import { useCompanyState, useCompanyDispatch } from '../../context/CompanyContext';

export default function FilterPanel({ industries, locations }) {
    const { industryFilter, locationFilter } = useCompanyState();
    const dispatch = useCompanyDispatch();

    const hasFilters = industryFilter || locationFilter;

    return (
        <Box
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 2,
                alignItems: 'center',
            }}
        >
            <FormControl size="small" sx={{ minWidth: 180 }}>
                <InputLabel id="industry-label">Industry</InputLabel>
                <Select
                    id="industry-filter"
                    labelId="industry-label"
                    label="Industry"
                    value={industryFilter}
                    onChange={(e) =>
                        dispatch({ type: 'SET_INDUSTRY_FILTER', payload: e.target.value })
                    }
                >
                    <MenuItem value="">
                        <em>All Industries</em>
                    </MenuItem>
                    {industries.map((ind) => (
                        <MenuItem key={ind} value={ind}>
                            {ind}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 200 }}>
                <InputLabel id="location-label">Location</InputLabel>
                <Select
                    id="location-filter"
                    labelId="location-label"
                    label="Location"
                    value={locationFilter}
                    onChange={(e) =>
                        dispatch({ type: 'SET_LOCATION_FILTER', payload: e.target.value })
                    }
                >
                    <MenuItem value="">
                        <em>All Locations</em>
                    </MenuItem>
                    {locations.map((loc) => (
                        <MenuItem key={loc} value={loc}>
                            {loc}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            {hasFilters && (
                <Button
                    id="clear-filters-btn"
                    size="small"
                    startIcon={<FilterAltOff />}
                    onClick={() => dispatch({ type: 'RESET_FILTERS' })}
                    sx={{ color: 'error.main' }}
                >
                    Clear Filters
                </Button>
            )}
        </Box>
    );
}
