import { createContext, useContext, useReducer } from 'react';

const CompanyContext = createContext(null);
const CompanyDispatchContext = createContext(null);

const initialState = {
    companies: [],
    loading: true,
    error: null,
    search: '',
    industryFilter: '',
    locationFilter: '',
    sortField: 'name',
    sortDirection: 'asc',
    viewMode: 'card', // 'card' | 'table'
    currentPage: 1,
    pageSize: 6,
};

function companyReducer(state, action) {
    switch (action.type) {
        case 'SET_COMPANIES':
            return { ...state, companies: action.payload, loading: false, error: null };
        case 'SET_LOADING':
            return { ...state, loading: action.payload };
        case 'SET_ERROR':
            return { ...state, error: action.payload, loading: false };
        case 'SET_SEARCH':
            return { ...state, search: action.payload, currentPage: 1 };
        case 'SET_INDUSTRY_FILTER':
            return { ...state, industryFilter: action.payload, currentPage: 1 };
        case 'SET_LOCATION_FILTER':
            return { ...state, locationFilter: action.payload, currentPage: 1 };
        case 'SET_SORT':
            return { ...state, sortField: action.payload.field, sortDirection: action.payload.direction };
        case 'SET_VIEW_MODE':
            return { ...state, viewMode: action.payload };
        case 'SET_PAGE':
            return { ...state, currentPage: action.payload };
        case 'SET_PAGE_SIZE':
            return { ...state, pageSize: action.payload, currentPage: 1 };
        case 'RESET_FILTERS':
            return { ...state, search: '', industryFilter: '', locationFilter: '', currentPage: 1 };
        default:
            return state;
    }
}

export function CompanyProvider({ children }) {
    const [state, dispatch] = useReducer(companyReducer, initialState);

    return (
        <CompanyContext.Provider value={state}>
            <CompanyDispatchContext.Provider value={dispatch}>
                {children}
            </CompanyDispatchContext.Provider>
        </CompanyContext.Provider>
    );
}

export function useCompanyState() {
    const context = useContext(CompanyContext);
    if (!context) throw new Error('useCompanyState must be used within CompanyProvider');
    return context;
}

export function useCompanyDispatch() {
    const context = useContext(CompanyDispatchContext);
    if (!context) throw new Error('useCompanyDispatch must be used within CompanyProvider');
    return context;
}
