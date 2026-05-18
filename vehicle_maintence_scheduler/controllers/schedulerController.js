import { fetchDepots, fetchVehicles } from '../services/apiService.js';

const getSchedulerData = async (req, res) => {
    try {
        const depots = await fetchDepots();
        const vehicles = await fetchVehicles();
        return res.json({
            success: true,
            depots,
            vehicles,
            message: 'Scheduler data fetched successfully'
        });
    } catch (error) {
        console.error('Error fetching scheduler data:', error.response?.data ?? error.message ?? error);
        return res.status(500).json({
            success: false,
            error: error.response?.data || error.message || 'Unknown scheduler fetch error',
            message: 'Failed to fetch scheduler data'
        });
    }
};

export { getSchedulerData };