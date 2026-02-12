import {
    Card,
    CardContent,
    Typography,
    Chip,
    Box,
    Avatar,
    Divider,
} from '@mui/material';
import {
    LocationOn,
    CalendarToday,
    People,
    TrendingUp,
    Language,
} from '@mui/icons-material';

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

export default function CompanyCard({ company }) {
    const color = INDUSTRY_COLORS[company.industry] || '#6C63FF';

    return (
        <Card
            id={`company-card-${company.id}`}
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'visible',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    borderRadius: '16px 16px 0 0',
                    background: `linear-gradient(90deg, ${color}, ${color}88)`,
                },
            }}
        >
            <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', pt: 3 }}>
                {/* Header */}
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                    <Avatar
                        sx={{
                            width: 48,
                            height: 48,
                            bgcolor: `${color}22`,
                            color: color,
                            fontWeight: 700,
                            fontSize: '1.1rem',
                        }}
                    >
                        {company.name.charAt(0)}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 700,
                                color: 'text.primary',
                                lineHeight: 1.3,
                                mb: 0.3,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {company.name}
                        </Typography>
                        <Chip
                            label={company.industry}
                            size="small"
                            sx={{
                                bgcolor: `${color}18`,
                                color: color,
                                fontWeight: 600,
                                fontSize: '0.7rem',
                                height: 24,
                            }}
                        />
                    </Box>
                </Box>

                {/* Description */}
                <Typography
                    variant="body2"
                    sx={{
                        mb: 2,
                        flex: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        lineHeight: 1.6,
                    }}
                >
                    {company.description}
                </Typography>

                <Divider sx={{ mb: 1.5 }} />

                {/* Meta info */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8 }}>
                    <MetaRow icon={<LocationOn />} text={company.location} />
                    <MetaRow icon={<CalendarToday />} text={`Founded ${company.founded}`} />
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <MetaRow icon={<People />} text={`${company.employees.toLocaleString()} employees`} />
                        <MetaRow icon={<TrendingUp />} text={company.revenue} />
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
}

function MetaRow({ icon, text }) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
            <Box sx={{ color: 'text.secondary', display: 'flex', '& svg': { fontSize: 15 } }}>
                {icon}
            </Box>
            <Typography variant="caption" color="text.secondary" noWrap>
                {text}
            </Typography>
        </Box>
    );
}
