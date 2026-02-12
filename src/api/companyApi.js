import axios from 'axios';
import companyData from '../../db.json';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 5000,
});

/**
 * Fetches all companies.
 * Tries JSON Server first; falls back to static db.json if unavailable.
 */
export const fetchCompanies = async () => {
    try {
        const response = await api.get('/companies');
        return response.data;
    } catch {
        console.info('JSON Server unavailable — using local data.');
        return companyData.companies;
    }
};

/**
 * Fetches a single company by ID.
 */
export const fetchCompanyById = async (id) => {
    try {
        const response = await api.get(`/companies/${id}`);
        return response.data;
    } catch {
        const company = companyData.companies.find((c) => c.id === Number(id));
        if (!company) throw new Error('Company not found');
        return company;
    }
};
