import { Box, Skeleton, Card, CardContent, Grid } from '@mui/material';

export default function Loader() {
    return (
        <Grid container spacing={3}>
            {Array.from({ length: 6 }).map((_, i) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                    <Card sx={{ height: 280 }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                                <Skeleton variant="circular" width={48} height={48} />
                                <Box sx={{ flex: 1 }}>
                                    <Skeleton variant="text" width="70%" height={24} />
                                    <Skeleton variant="rounded" width={80} height={22} sx={{ mt: 0.5 }} />
                                </Box>
                            </Box>
                            <Skeleton variant="text" width="100%" />
                            <Skeleton variant="text" width="90%" />
                            <Skeleton variant="text" width="60%" />
                            <Box sx={{ mt: 3 }}>
                                <Skeleton variant="text" width="50%" />
                                <Skeleton variant="text" width="40%" />
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
}
