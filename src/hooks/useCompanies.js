import { useEffect, useMemo, useCallback } from 'react';
import { useCompanyState, useCompanyDispatch } from '../context/CompanyContext';
import { fetchCompanies } from '../api/companyApi';

export default function useCompanies() {
    const state = useCompanyState();
    const dispatch = useCompanyDispatch();

    const {
        companies,
        loading,
        error,
        search,
        industryFilter,
        locationFilter,
        sortField,
        sortDirection,
        currentPage,
        pageSize,
    } = state;

    /* ─── fetch on mount ─── */
    useEffect(() => {
        let cancelled = false;
        const load = async () => {
            dispatch({ type: 'SET_LOADING', payload: true });
            try {
                const data = await fetchCompanies();
                if (!cancelled) dispatch({ type: 'SET_COMPANIES', payload: data });
            } catch (err) {
                if (!cancelled)
                    dispatch({ type: 'SET_ERROR', payload: err.message || 'Failed to load companies' });
            }
        };
        load();
        return () => { cancelled = true; };
    }, [dispatch]);

    /* ─── derived: unique filter options ─── */
    const industries = useMemo(
        () => [...new Set(companies.map((c) => c.industry))].sort(),
        [companies]
    );

    const locations = useMemo(
        () => [...new Set(companies.map((c) => c.location))].sort(),
        [companies]
    );

    /* ─── derived: filtered + sorted list ─── */
    const filteredCompanies = useMemo(() => {
        let result = [...companies];

        // search
        if (search) {
            const q = search.toLowerCase();
            result = result.filter(
                (c) =>
                    c.name.toLowerCase().includes(q) ||
                    c.description.toLowerCase().includes(q) ||
                    c.industry.toLowerCase().includes(q) ||
                    c.location.toLowerCase().includes(q)
            );
        }

        // industry
        if (industryFilter) {
            result = result.filter((c) => c.industry === industryFilter);
        }

        // location
        if (locationFilter) {
            result = result.filter((c) => c.location === locationFilter);
        }

        // sort
        result.sort((a, b) => {
            let valA = a[sortField];
            let valB = b[sortField];
            if (typeof valA === 'string') {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
            }
            if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
            if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });

        return result;
    }, [companies, search, industryFilter, locationFilter, sortField, sortDirection]);

    /* ─── derived: paginated slice ─── */
    const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / pageSize));

    const paginatedCompanies = useMemo(
        () => filteredCompanies.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        [filteredCompanies, currentPage, pageSize]
    );

    /* ─── retry ─── */
    const retry = useCallback(async () => {
        dispatch({ type: 'SET_LOADING', payload: true });
        dispatch({ type: 'SET_ERROR', payload: null });
        try {
            const data = await fetchCompanies();
            dispatch({ type: 'SET_COMPANIES', payload: data });
        } catch (err) {
            dispatch({ type: 'SET_ERROR', payload: err.message || 'Failed to load companies' });
        }
    }, [dispatch]);

    return {
        ...state,
        industries,
        locations,
        filteredCompanies,
        paginatedCompanies,
        totalPages,
        totalResults: filteredCompanies.length,
        retry,
    };
}
