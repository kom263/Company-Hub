import { Box, Typography, Link } from '@mui/material';
import { Favorite } from '@mui/icons-material';

export default function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                py: 3,
                px: 2,
                mt: 'auto',
                textAlign: 'center',
                borderTop: '1px solid',
                borderColor: 'divider',
            }}
        >
            <Typography variant="body2" color="text.secondary">
                Built with <Favorite sx={{ fontSize: 14, verticalAlign: 'middle', color: '#FF5C6B', mx: 0.3 }} /> using React &amp; Material UI
            </Typography>
            <Typography variant="caption" color="text.secondary">
                © {new Date().getFullYear()} CompanyHub — All rights reserved
            </Typography>
        </Box>
    );
}
