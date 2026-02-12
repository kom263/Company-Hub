import { AppBar, Toolbar, Typography, IconButton, Box, Chip } from '@mui/material';
import { DarkMode, LightMode, Business } from '@mui/icons-material';

export default function Header({ darkMode, onToggleTheme }) {
    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                background: darkMode
                    ? 'rgba(10, 14, 26, 0.85)'
                    : 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid',
                borderColor: 'divider',
            }}
        >
            <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                        sx={{
                            width: 42,
                            height: 42,
                            borderRadius: 2.5,
                            background: 'linear-gradient(135deg, #6C63FF 0%, #00D9A6 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Business sx={{ color: '#fff', fontSize: 24 }} />
                    </Box>
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 800,
                                background: 'linear-gradient(135deg, #6C63FF, #00D9A6)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                lineHeight: 1.2,
                            }}
                        >
                            CompanyHub
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1 }}>
                            Enterprise Directory
                        </Typography>
                    </Box>
                    <Chip
                        label="v1.0"
                        size="small"
                        sx={{
                            ml: 1,
                            height: 22,
                            fontSize: '0.65rem',
                            background: 'rgba(108, 99, 255, 0.1)',
                            color: 'primary.main',
                            border: '1px solid rgba(108, 99, 255, 0.2)',
                        }}
                    />
                </Box>
                <IconButton onClick={onToggleTheme} color="inherit" id="theme-toggle">
                    {darkMode ? <LightMode /> : <DarkMode />}
                </IconButton>
            </Toolbar>
        </AppBar>
    );
}
