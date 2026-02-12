import { useState, useEffect } from 'react';
import { TextField, InputAdornment } from '@mui/material';
import { Search, Clear } from '@mui/icons-material';
import { useCompanyState, useCompanyDispatch } from '../../context/CompanyContext';

export default function SearchBar() {
    const { search } = useCompanyState();
    const dispatch = useCompanyDispatch();
    const [localSearch, setLocalSearch] = useState(search);

    /* debounce */
    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch({ type: 'SET_SEARCH', payload: localSearch });
        }, 300);
        return () => clearTimeout(timer);
    }, [localSearch, dispatch]);

    /* sync external reset */
    useEffect(() => {
        setLocalSearch(search);
    }, [search]);

    return (
        <TextField
            id="search-input"
            fullWidth
            size="small"
            placeholder="Search companies by name, industry, or location…"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            InputProps={{
                startAdornment: (
                    <InputAdornment position="start">
                        <Search sx={{ color: 'text.secondary', fontSize: 20 }} />
                    </InputAdornment>
                ),
                endAdornment: localSearch ? (
                    <InputAdornment position="end">
                        <Clear
                            sx={{ cursor: 'pointer', fontSize: 18, color: 'text.secondary' }}
                            onClick={() => setLocalSearch('')}
                        />
                    </InputAdornment>
                ) : null,
            }}
            sx={{ maxWidth: 480 }}
        />
    );
}
