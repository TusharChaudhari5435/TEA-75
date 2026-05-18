import axios from 'axios';
import { getAuthToken } from './authService.js';

const getAuthHeaders = async () => {
    const token = await getAuthToken();
    return {
        Authorization: `Bearer ${token}`
    };
};

const fetchDepots = async () => {
    try {
        const headers = await getAuthHeaders();
        const response = await axios.get('http://4.224.186.213/evaluation-service/depots', { headers });
        return response.data;
    } catch (error) {
        console.error('Error fetching depots:', error.response?.data ?? error.message ?? error);
        throw error;
    }
};

const fetchVehicles = async () => {
    try {
        const headers = await getAuthHeaders();
        const response = await axios.get('http://4.224.186.213/evaluation-service/vehicles', { headers });
        return response.data;
    } catch (error) {
        console.error('Error fetching vehicles:', error.response?.data ?? error.message ?? error);
        throw error;
    }
};

export { fetchDepots, fetchVehicles };