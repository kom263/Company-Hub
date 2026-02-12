import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    Avatar,
    Box,
    Typography,
    TableSortLabel,
} from '@mui/material';
import { useCompanyState, useCompanyDispatch } from '../../context/CompanyContext';

const INDUSTRY_COLORS = {
    Technology: '#6C63FF',
    Energy: '#00D9A6',
    Healthcare: '#FF5C6B',
    Finance: '#FFB74D',
    Agriculture: '#66BB6A',
    Education: '#42A5F5',
    Automotive: '#AB47BC',
    'Real Estate': '#EC407A',
    Media: '#FFA726',
    Logistics: '#26C6DA',
    Aerospace: '#5C6BC0',
    Manufacturing: '#78909C',
    'Food & Beverage': '#D4E157',
    'Sports & Fitness': '#EF5350',
    Retail: '#7E57C2',
    'Travel & Tourism': '#26A69A',
    Construction: '#8D6E63',
};

const COLUMNS = [
    { id: 'name', label: 'Company', sortable: true },
    { id: 'industry', label: 'Industry', sortable: true },
    { id: 'location', label: 'Location', sortable: true },
    { id: 'founded', label: 'Founded', sortable: true },
    { id: 'employees', label: 'Employees', sortable: true },
    { id: 'revenue', label: 'Revenue', sortable: false },
];

export default function CompanyTable({ companies }) {
    const { sortField, sortDirection } = useCompanyState();
    const dispatch = useCompanyDispatch();

    const handleSort = (field) => {
        const isAsc = sortField === field && sortDirection === 'asc';
        dispatch({
            type: 'SET_SORT',
            payload: { field, direction: isAsc ? 'desc' : 'asc' },
        });
    };

    return (
        <TableContainer
            component={Paper}
            sx={{
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                background: 'transparent',
                backdropFilter: 'blur(20px)',
                overflow: 'auto',
            }}
        >
            <Table id="company-table" size="medium">
                <TableHead>
                    <TableRow
                        sx={{
                            '& th': {
                                fontWeight: 700,
                                fontSize: '0.8rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                borderColor: 'divider',
                            },
                        }}
                    >
                        {COLUMNS.map((col) => (
                            <TableCell key={col.id}>
                                {col.sortable ? (
                                    <TableSortLabel
                                        active={sortField === col.id}
                                        direction={sortField === col.id ? sortDirection : 'asc'}
                                        onClick={() => handleSort(col.id)}
                                    >
                                        {col.label}
                                    </TableSortLabel>
                                ) : (
                                    col.label
                                )}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {companies.map((company) => {
                        const color = INDUSTRY_COLORS[company.industry] || '#6C63FF';
                        return (
                            <TableRow
                                key={company.id}
                                hover
                                sx={{
                                    transition: 'background 0.2s',
                                    '& td': { borderColor: 'divider' },
                                }}
                            >
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <Avatar
                                            sx={{
                                                width: 36,
                                                height: 36,
                                                bgcolor: `${color}22`,
                                                color: color,
                                                fontWeight: 700,
                                                fontSize: '0.9rem',
                                            }}
                                        >
                                            {company.name.charAt(0)}
                                        </Avatar>
                                        <Box>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                {company.name}
                                            </Typography>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: 1,
                                                    WebkitBoxOrient: 'vertical',
                                                    overflow: 'hidden',
                                                    maxWidth: 240,
                                                }}
                                            >
                                                {company.description}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={company.industry}
                                        size="small"
                                        sx={{
                                            bgcolor: `${color}18`,
                                            color: color,
                                            fontWeight: 600,
                                            fontSize: '0.7rem',
                                        }}
                                    />
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">{company.location}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">{company.founded}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">
                                        {company.employees.toLocaleString()}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        {company.revenue}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
