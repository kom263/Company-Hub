import { Box, Typography, Button, Paper } from '@mui/material';
import { ErrorOutline, Refresh } from '@mui/icons-material';

export default function ErrorState({ message, onRetry }) {
    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                py: 10,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    p: 5,
                    textAlign: 'center',
                    maxWidth: 420,
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'error.main',
                    bgcolor: 'rgba(255, 92, 107, 0.05)',
                }}
            >
                <ErrorOutline sx={{ fontSize: 56, color: 'error.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                    Something went wrong
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    {message || 'An unexpected error occurred while loading company data.'}
                </Typography>
                {onRetry && (
                    <Button
                        id="retry-btn"
                        variant="contained"
                        startIcon={<Refresh />}
                        onClick={onRetry}
                        sx={{
                            background: 'linear-gradient(135deg, #6C63FF 0%, #4A42D4 100%)',
                        }}
                    >
                        Try Again
                    </Button>
                )}
            </Paper>
        </Box>
    );
}
