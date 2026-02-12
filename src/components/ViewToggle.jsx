import { ToggleButton, ToggleButtonGroup, Tooltip } from '@mui/material';
import { ViewModule, ViewList } from '@mui/icons-material';
import { useCompanyState, useCompanyDispatch } from '../context/CompanyContext';

export default function ViewToggle() {
    const { viewMode } = useCompanyState();
    const dispatch = useCompanyDispatch();

    return (
        <ToggleButtonGroup
            id="view-toggle"
            value={viewMode}
            exclusive
            onChange={(_, val) => val && dispatch({ type: 'SET_VIEW_MODE', payload: val })}
            size="small"
            sx={{
                '& .MuiToggleButton-root': {
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: '12px !important',
                    px: 1.5,
                    '&.Mui-selected': {
                        background: 'rgba(108, 99, 255, 0.15)',
                        color: 'primary.main',
                    },
                },
            }}
        >
            <Tooltip title="Card View">
                <ToggleButton value="card" aria-label="card view">
                    <ViewModule fontSize="small" />
                </ToggleButton>
            </Tooltip>
            <Tooltip title="Table View">
                <ToggleButton value="table" aria-label="table view">
                    <ViewList fontSize="small" />
                </ToggleButton>
            </Tooltip>
        </ToggleButtonGroup>
    );
}
