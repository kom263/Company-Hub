import { Box, Typography, Paper } from '@mui/material';
import { SearchOff } from '@mui/icons-material';

export default function EmptyState() {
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
                    maxWidth: 400,
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                }}
            >
                <SearchOff sx={{ fontSize: 56, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                    No companies found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Try adjusting your filters or search terms to find what you&apos;re looking for.
                </Typography>
            </Paper>
        </Box>
    );
}
